import{R as e}from"./iframe-BnJJ8Iji.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-BO7vRLI-.js";import{R as h}from"./zIndexSlice-CENcgDr2.js";import{C as g}from"./ComposedChart-FBEFrkYZ.js";import{L as x}from"./Line-DgrtaWoB.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BAP9p_DY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CmQedjP_.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-CEIF4qc5.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm--ASu6Mig.js";import"./index-0wNA3Fk1.js";import"./index-hGn6SgWX.js";import"./Layer-DZl0RKEY.js";import"./Text-VUzLy_Dq.js";import"./ZIndexLayer-BInWz2hr.js";import"./Label-Cuj5g3A7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-u7xaUeWH.js";import"./types-agFF42PZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-qft88Z-T.js";import"./index-MDHKQOys.js";import"./index-Dyb-_-3c.js";import"./axisSelectors-TfA_qF9l.js";import"./RechartsWrapper-BCgihKoP.js";import"./index-Cvo1sQvN.js";import"./fillDefinitions-XUPI8Ap7.js";import"./CartesianChart-BwGDQ9UD.js";import"./chartDataContext--KVldys1.js";import"./CategoricalChart-BN4vmX-M.js";import"./getMaxDotSize-7Lr4qrC4.js";import"./dataEntryStyles-Cd7pkLYv.js";import"./Curve-CHeFb_z3.js";import"./step-_6DELxK3.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D40lqvN6.js";import"./ActivePoints-BJgc9Ydq.js";import"./Dot-DEdjkNSV.js";import"./Symbols-CaHC4tBY.js";import"./symbol-D_7ZXiQn.js";import"./activeStyles-B7OZnsm3.js";import"./ErrorBarContext-BnOmNvFR.js";import"./SetGraphicalItem-CJMOAJph.js";import"./ActiveShapeUtils-DpDdOZzO.js";import"./useEffectiveDataKey-DwQjcZwW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CdL7pt2k.js";import"./Rectangle-caZ1CS9z.js";import"./util-Dxo8gN5i.js";import"./Sector-ByGLZSMS.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
