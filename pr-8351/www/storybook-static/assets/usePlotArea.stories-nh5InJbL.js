import{R as t}from"./iframe-DGpydBRS.js";import{z as a}from"./RechartsWrapper-CzvwkwrF.js";import{R as p}from"./zIndexSlice-CSfHXNZL.js";import{C as n}from"./ComposedChart-DcNWPqxJ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CPwqJdhK.js";import{X as l}from"./XAxis-DSquEEJY.js";import{Y as h}from"./YAxis-CxhcPaD8.js";import{L as c}from"./Legend-Chqux4IG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiMyXUkr.js";import"./get-CjriyByo.js";import"./axisSelectors-CMM1iHSI.js";import"./redux-toolkit.esm-fCOynwQ0.js";import"./index-CWRM2hM6.js";import"./index-CsLNsi4p.js";import"./polarAxisSelectors-B8sjy7Dp.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bpjc8bNk.js";import"./index-C6jv6x9o.js";import"./index-Bt8X7UMl.js";import"./renderedTicksSlice-QrlVBCZA.js";import"./index-RmSVpRLj.js";import"./fillDefinitions-DMvLYfWA.js";import"./CartesianChart-CHsSdF_z.js";import"./chartDataContext-BRFzdDXM.js";import"./CategoricalChart-CStB4SO8.js";import"./getRadiusAndStrokeWidthFromDot-BaEXwx1c.js";import"./Layer-Caipigic.js";import"./Curve-9BUG1fYM.js";import"./types-YXtUh4DU.js";import"./step-C4r9joge.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-DwQoIkvM.js";import"./Label-Cny6kGcP.js";import"./Text-CKNS-CXa.js";import"./ZIndexLayer-B9wln-bc.js";import"./ActivePoints-Di6izkpy.js";import"./Dot-DH8PnNOR.js";import"./activeStyles-CLv-QTNf.js";import"./useAnimationId-CfwzM10p.js";import"./Symbols-D6tgrxJM.js";import"./symbol-BkLbKY6F.js";import"./ErrorBarContext-BhhQD29j.js";import"./SetGraphicalItem-DX1y49cD.js";import"./ActiveShapeUtils-BYH3ugyg.js";import"./useEffectiveDataKey-xJjHDo4_.js";import"./CartesianAxis-wIJTfZXc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-Bpapr4NH.js";import"./uniqBy-D207ZKg5.js";import"./iteratee-qq-um3YR.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
