import{R as e}from"./iframe-Coh2daSF.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CKiMWaea.js";import{R as h}from"./zIndexSlice-CTLgbOx6.js";import{C as g}from"./ComposedChart-Dsfz1IlF.js";import{L as x}from"./Line-lrs9zyNY.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-DchLYzQh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNkz4q-Q.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-B1L2lcsS.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-B4f-Bf_D.js";import"./index-CaEEjYO8.js";import"./index-BU-uV1-i.js";import"./Layer-BbW8LBgd.js";import"./Text-C6Yz5blP.js";import"./ZIndexLayer-J7jvdPQ_.js";import"./Label-CYnOQcQw.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C-PPvHM4.js";import"./types-C0CyjA0L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DB3aPB9s.js";import"./index-ChPDgilY.js";import"./index-D5ZLIUCc.js";import"./axisSelectors-CcSSoEnm.js";import"./RechartsWrapper--R8UUSkf.js";import"./index-BE1XMJXq.js";import"./fillDefinitions-B4BnHVAu.js";import"./CartesianChart-_9LUC2wB.js";import"./chartDataContext-X4s7SDTi.js";import"./CategoricalChart-C04tMoOL.js";import"./getRadiusAndStrokeWidthFromDot-BlbbG9LI.js";import"./Curve-4zTV4yUo.js";import"./step-BwB6tEEq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-B3rBQwEv.js";import"./dataEntryStyles-B_JgB1d8.js";import"./ActivePoints-DU6jHj-3.js";import"./Dot-BuAMXy92.js";import"./activeStyles-PRuRk4Ir.js";import"./Symbols-BLrxLbQj.js";import"./symbol-o4Ndfbwm.js";import"./ErrorBarContext-Obldb5fG.js";import"./SetGraphicalItem-k9H-cwHX.js";import"./ActiveShapeUtils-j5a4dvfO.js";import"./useEffectiveDataKey-BgEBuEvt.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-yOZ2ZNpc.js";import"./Rectangle-D1WeFwrM.js";import"./util-Dxo8gN5i.js";import"./Sector-B34UZ3Qr.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
