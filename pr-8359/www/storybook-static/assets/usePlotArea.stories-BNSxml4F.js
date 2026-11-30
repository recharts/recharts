import{R as t}from"./iframe-CLjAZ6fH.js";import{z as a}from"./RechartsWrapper-NkDS8Mka.js";import{R as p}from"./zIndexSlice-B-zcw-yW.js";import{C as n}from"./ComposedChart-DBtLqul2.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BRzvjsfg.js";import{X as l}from"./XAxis-CNnnXxqK.js";import{Y as h}from"./YAxis-DfgAQ81-.js";import{L as c}from"./Legend-C2GvWYgF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-hyEQfTmj.js";import"./get-CjriyByo.js";import"./axisSelectors-BJBbgfhX.js";import"./redux-toolkit.esm-BosKScP1.js";import"./index-DCTUDJjN.js";import"./index-CmVLc0xa.js";import"./polarAxisSelectors-BynoOCEv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-7VNDEr8m.js";import"./index-CPw6Kwlx.js";import"./index-fvB9LblF.js";import"./renderedTicksSlice-De7GeHhd.js";import"./index-D93lACj_.js";import"./fillDefinitions-bpMWBWY7.js";import"./CartesianChart-DibSnEr6.js";import"./chartDataContext-qTZNIBBw.js";import"./CategoricalChart-PAt1mIbO.js";import"./getRadiusAndStrokeWidthFromDot-CceofLrq.js";import"./Layer-D0CvW4KL.js";import"./Curve-DWiklkpe.js";import"./types-CIDMengU.js";import"./step-DzfZol4s.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-8kyr0O32.js";import"./dataEntryStyles-Czizh1w9.js";import"./Label-Db8dbtGw.js";import"./Text-CDSRSkDO.js";import"./ZIndexLayer-DYI47zkC.js";import"./ActivePoints-BBLP7XxD.js";import"./Dot-DMM8Ysk3.js";import"./activeStyles-C2VhuItL.js";import"./useAnimationId-BOcO0Pyf.js";import"./Symbols-DfORiZT4.js";import"./symbol-II3iVwhD.js";import"./ErrorBarContext-rVmjQkE-.js";import"./SetGraphicalItem-BEAL6MxF.js";import"./ActiveShapeUtils-DUWlkVg2.js";import"./useEffectiveDataKey-OAxZIkT1.js";import"./CartesianAxis-BjxDgoLD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-C17mk9q7.js";import"./uniqBy-BLFRmsxj.js";import"./iteratee-Bg96C2dz.js";import"./isArguments-yB-y1yaH.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
