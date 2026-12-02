import{R as t}from"./iframe-Dj_jyNx9.js";import{z as a}from"./RechartsWrapper-D-0V28Kd.js";import{R as p}from"./zIndexSlice-BweGKyOq.js";import{C as n}from"./ComposedChart-Br7mScJv.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CXKzK9Ob.js";import{X as l}from"./XAxis-B7D7geMR.js";import{Y as h}from"./YAxis-5AX3__xU.js";import{L as c}from"./Legend-Du4c3wka.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-NorcM_GI.js";import"./get-cmkoey9f.js";import"./axisSelectors-CQ2jeVxW.js";import"./redux-toolkit.esm-BXB3QDcS.js";import"./index-BBhTvt05.js";import"./index-Bidi0iQG.js";import"./polarAxisSelectors-iA3nfkjA.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B3wD0meM.js";import"./index-XDyR4fYS.js";import"./index-BHWWOqam.js";import"./renderedTicksSlice-38i3FiGS.js";import"./index-ILBBlly6.js";import"./fillDefinitions-DjC1gCEn.js";import"./CartesianChart-Bl1ubf3R.js";import"./chartDataContext-lvssOc74.js";import"./CategoricalChart-D5xZKRjA.js";import"./getRadiusAndStrokeWidthFromDot-B5OseHYW.js";import"./Layer-0zn_caeS.js";import"./Curve-CUbJnxiZ.js";import"./types-Bs21hPlZ.js";import"./step-Bzut3sQT.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-Dz8G3Bk5.js";import"./dataEntryStyles-B7bAlb4j.js";import"./Label-Ch_p7Wue.js";import"./Text-C6uNocyP.js";import"./ZIndexLayer-CBArRGuY.js";import"./ActivePoints-BO1j-2mo.js";import"./Dot-CT-diDX8.js";import"./activeStyles-DKAjBg0h.js";import"./useAnimationId-Cj56bE-D.js";import"./Symbols-DpUhSFS5.js";import"./symbol-DlGq23zT.js";import"./ErrorBarContext-C3q5QobQ.js";import"./SetGraphicalItem-Bc-2e3rW.js";import"./ActiveShapeUtils-w3zl02UW.js";import"./useEffectiveDataKey-Bpited_n.js";import"./CartesianAxis-Bb3Y-RiS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-DYGxnNFK.js";import"./uniqBy-B_z58sRf.js";import"./iteratee-BECqPkZ3.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
