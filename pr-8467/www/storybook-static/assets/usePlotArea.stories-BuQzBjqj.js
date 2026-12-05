import{R as t}from"./iframe-DVKB1Cvi.js";import{x as a}from"./RechartsWrapper-6qwXUNH_.js";import{R as p}from"./zIndexSlice-BQOz6z2v.js";import{C as n}from"./ComposedChart-Co76Y9p-.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CljbBlif.js";import{X as l}from"./XAxis-DOvsSkDS.js";import{Y as h}from"./YAxis-Y9BzyWGM.js";import{L as c}from"./Legend-BL9FSbp2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-COZWk0IP.js";import"./get-cmkoey9f.js";import"./axisSelectors-BzKH_6xp.js";import"./redux-toolkit.esm-ChdzBqnx.js";import"./index-CqBNpOyg.js";import"./index-ytvIF__v.js";import"./polarAxisSelectors-DpBWcm-P.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DnGITasq.js";import"./index-C-X8Pb32.js";import"./index-B4vvq0GJ.js";import"./renderedTicksSlice-B7wX7E2a.js";import"./index-D6GGByAU.js";import"./fillDefinitions-CDudqjwF.js";import"./CartesianChart-D9kEwLql.js";import"./chartDataContext-vQEgm9up.js";import"./CategoricalChart-BMC5MBq4.js";import"./getRadiusAndStrokeWidthFromDot-t3csaFxz.js";import"./Layer-CvzdCOZ-.js";import"./Curve-DdIaMTBv.js";import"./types-CXZZ3_Fj.js";import"./step-DZJDQr90.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DkyH4yaA.js";import"./dataEntryStyles-CrKLSj-U.js";import"./Label-DRd7kwT3.js";import"./Text-SuEoga3D.js";import"./ZIndexLayer-lk15BKmV.js";import"./ActivePoints-CaahKIEf.js";import"./Dot-CRgitebC.js";import"./activeStyles-BH16cxpJ.js";import"./useAnimationId-BaNDHDHm.js";import"./Symbols-CWqyXPlD.js";import"./symbol-B3wagsk3.js";import"./ErrorBarContext-DJPh77Ex.js";import"./SetGraphicalItem-CgAJsrB8.js";import"./ActiveShapeUtils-DFE_3tiw.js";import"./useEffectiveDataKey-C9HS4eMi.js";import"./CartesianAxis-wU3xU0md.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-B-RmqOKk.js";import"./uniqBy-CRtBRWW_.js";import"./iteratee-CY05I6kt.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
