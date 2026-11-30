import{R as e}from"./iframe-J-4ClwUK.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-B7bGP9Fi.js";import{R as h}from"./zIndexSlice-CwQiaR1h.js";import{C as g}from"./ComposedChart-C14mJkwv.js";import{L as x}from"./Line-BCSoQPRR.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DnGYl3-d.js";import{T as V}from"./Tooltip-C6_L7dfL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHoOmbHV.js";import"./get-CjriyByo.js";import"./CartesianAxis-LS60JqxQ.js";import"./Layer-DF09xhci.js";import"./Text-DFqO7OcH.js";import"./ZIndexLayer-BV1Nibj0.js";import"./index-CbKDgKtz.js";import"./index-BFuodRwZ.js";import"./Label-CUC5p2EF.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BRhxoweP.js";import"./redux-toolkit.esm-CiCnDurc.js";import"./types-BKREQDDY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DYsXI6TU.js";import"./index-DMuN7CeT.js";import"./index-nZGcz6aJ.js";import"./isBuffer-AZzsDYE7.js";import"./axisSelectors-rqmL79Ja.js";import"./RechartsWrapper-ClKPYD9d.js";import"./index-Mp1ixcps.js";import"./fillDefinitions-DittcQS6.js";import"./CartesianChart-BNl7-oj0.js";import"./chartDataContext-4D53O55z.js";import"./CategoricalChart-Beg5OUx2.js";import"./getRadiusAndStrokeWidthFromDot-BDEV-IOS.js";import"./Curve-DkmJn-Z8.js";import"./step-D7E9c9EN.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-COt1_hxB.js";import"./ActivePoints-C2yR9GH0.js";import"./Dot-DV__w91_.js";import"./activeStyles-Blu-GUwl.js";import"./useAnimationId-tnbpkSUI.js";import"./Symbols-D-RXn51K.js";import"./symbol-DSD_Ky-L.js";import"./ErrorBarContext-DUdysckz.js";import"./SetGraphicalItem-BqTmdPxr.js";import"./ActiveShapeUtils-u4IpRhOO.js";import"./useEffectiveDataKey-4cKohzl0.js";import"./getUniqPayload-DB9qf7jq.js";import"./uniqBy-BL73bwSZ.js";import"./iteratee-BMVN8-xH.js";import"./isArguments-yB-y1yaH.js";import"./Cross-DPX-rnKx.js";import"./Rectangle-DNYoX_AW.js";import"./util-Dxo8gN5i.js";import"./Sector-Dh1wsh4N.js";const qt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},Pt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
