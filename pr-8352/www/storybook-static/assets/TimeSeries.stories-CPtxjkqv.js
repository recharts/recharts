import{R as e}from"./iframe-B4yh2FVs.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DHrzZyZA.js";import{R as h}from"./zIndexSlice-DPAduVPK.js";import{C as g}from"./ComposedChart-DJe9V403.js";import{L as x}from"./Line-r_Ls25Tr.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-CbNldee1.js";import{T as V}from"./Tooltip-BKKDs-nm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUFt5jwo.js";import"./get-CjriyByo.js";import"./CartesianAxis-CEqW0X3z.js";import"./Layer-B4HJyDhX.js";import"./Text-BIIgAYof.js";import"./ZIndexLayer-CSyJzwDR.js";import"./index-Cju0Bgk5.js";import"./index-CTDQp-o3.js";import"./Label-BXmCYCHN.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Vc_o3rPc.js";import"./redux-toolkit.esm-C8j-R-QU.js";import"./types-DN-y5iUS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ByQNEs7U.js";import"./index-D0qX2dpI.js";import"./index-zz9ICnW3.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-D1v0TlAL.js";import"./RechartsWrapper-DAZ0AKJC.js";import"./index-WAeiQzN4.js";import"./fillDefinitions-DKzCkUjs.js";import"./CartesianChart-DJw9V3Z_.js";import"./chartDataContext-CnnCxC6r.js";import"./CategoricalChart-CK-fUtCL.js";import"./getRadiusAndStrokeWidthFromDot-2bpdQjDD.js";import"./Curve-DS008VMl.js";import"./step-BPg95oj7.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Ct8xIiWc.js";import"./ActivePoints-CFh2V9aS.js";import"./Dot-C4vc7wkh.js";import"./activeStyles-DU539XNG.js";import"./useAnimationId-DERU0F1l.js";import"./Symbols-CZjAFS7h.js";import"./symbol-CEcHBDzR.js";import"./ErrorBarContext-PoHEGpB4.js";import"./SetGraphicalItem-DxF7v8_o.js";import"./ActiveShapeUtils-Baoqfb9F.js";import"./useEffectiveDataKey-CjPbl6iy.js";import"./getUniqPayload-Dpyhhe72.js";import"./uniqBy-63pQvn3y.js";import"./iteratee-ByEXbTZm.js";import"./isArguments-yB-y1yaH.js";import"./Cross-CwxTurXb.js";import"./Rectangle-CukBIVH0.js";import"./util-Dxo8gN5i.js";import"./Sector-DZnPd296.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,Pt as __namedExportsOrder,qt as default};
