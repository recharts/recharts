import{R as t}from"./iframe-BXl_81OY.js";import{x as a}from"./RechartsWrapper-BhSb2_6r.js";import{R as p}from"./zIndexSlice-Ce6ZxjCv.js";import{C as n}from"./ComposedChart-aGxFG1DN.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-zL_83iOv.js";import{X as l}from"./XAxis-D002BYdE.js";import{Y as h}from"./YAxis-qJ_cwqdh.js";import{L as c}from"./Legend-Cuin288S.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B72ogqoE.js";import"./get-cmkoey9f.js";import"./axisSelectors-0kKFzIda.js";import"./redux-toolkit.esm-Bq4_LG-o.js";import"./index-j2LVoBD-.js";import"./index-lX-TpieS.js";import"./polarAxisSelectors-DZNyqU6p.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B2dCNPt6.js";import"./index-CQsr-j4F.js";import"./index-CxFVHvzb.js";import"./renderedTicksSlice-k_cSE0Zx.js";import"./index-Bxvi2pkw.js";import"./fillDefinitions-BChsH9dj.js";import"./CartesianChart-CgaqYGi2.js";import"./chartDataContext-BZPnLicn.js";import"./CategoricalChart-cEFlTf56.js";import"./getRadiusAndStrokeWidthFromDot-NpuwKqq5.js";import"./Layer-DDVCUvU7.js";import"./Curve-FYdRVvx6.js";import"./types-Bu8gRljY.js";import"./step-BMGV6p97.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BRIfRnzt.js";import"./dataEntryStyles-B7bP0NMT.js";import"./Label-Cxl8YhV9.js";import"./Text-C-_IW7r9.js";import"./ZIndexLayer-Dqgp35Oc.js";import"./ActivePoints-Bav6SQeB.js";import"./Dot-CFrlpu_P.js";import"./activeStyles-CjNfNMRt.js";import"./useAnimationId-BDdxgv_1.js";import"./Symbols-CmJa7GDo.js";import"./symbol-MZRFSfNf.js";import"./ErrorBarContext-CiMHOrUv.js";import"./SetGraphicalItem-C5UVEAZG.js";import"./ActiveShapeUtils-B402cA10.js";import"./useEffectiveDataKey-Dl719bV2.js";import"./CartesianAxis-BjEiDHSO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-DIIsuy7y.js";import"./uniqBy-DU6n0RSH.js";import"./iteratee-zFKISd6k.js";import"./isArguments-zymKnsAs.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
