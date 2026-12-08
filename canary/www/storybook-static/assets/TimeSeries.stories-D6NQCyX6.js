import{R as e}from"./iframe-B9m2Iz7A.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DHnFj2y3.js";import{R as h}from"./zIndexSlice-FvTaWOHa.js";import{C as g}from"./ComposedChart-CS9sksx6.js";import{L as x}from"./Line-DLBUgq29.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-uEnybpHb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BDvvGxIx.js";import"./get-DleaNqK5.js";import"./CartesianAxis-DXyh77bs.js";import"./Layer-B2dydQU4.js";import"./Text-qotCEX6s.js";import"./ZIndexLayer-DAyIWMeP.js";import"./index-bQKS3wQi.js";import"./index-g2AztlRL.js";import"./Label-Bxc6jaDQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C47qH3gO.js";import"./redux-toolkit.esm-Wrs5NIoK.js";import"./types-Ch8LlB0o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-NtNct4c1.js";import"./index-B0-wO70p.js";import"./index-DOBQCFAu.js";import"./axisSelectors-H5phqgna.js";import"./RechartsWrapper-BjxGvtn_.js";import"./index-B-xpGHNj.js";import"./fillDefinitions-lSV3dAwh.js";import"./CartesianChart-DEmm_dBl.js";import"./chartDataContext-Z54YJtwd.js";import"./CategoricalChart--Ix8CiH-.js";import"./getRadiusAndStrokeWidthFromDot-BLkIY3Dk.js";import"./Curve-CyCcJ3kH.js";import"./step-VgklYUtt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-D-BPdXGE.js";import"./useAnimationId-BX8efTy9.js";import"./dataEntryStyles-C5Mrx4-O.js";import"./ActivePoints-4g8s5O0W.js";import"./Dot-zsD3f83X.js";import"./activeStyles-DHVO37BV.js";import"./Symbols-BrjeQde4.js";import"./symbol-46650KDy.js";import"./ErrorBarContext-mSesIbVW.js";import"./SetGraphicalItem-BevHar7t.js";import"./ActiveShapeUtils-QxUZZH1N.js";import"./useEffectiveDataKey-fZjEMFyq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DPYO8qIG.js";import"./Rectangle-0luha0lh.js";import"./util-Dxo8gN5i.js";import"./Sector-CJaS9hIR.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
