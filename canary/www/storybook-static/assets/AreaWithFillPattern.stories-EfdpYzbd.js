import{R as t}from"./iframe-DnN01vHc.js";import{R as p}from"./zIndexSlice-D3gpD6xF.js";import{C as m}from"./ComposedChart-BfQziRmW.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-CR1rIfHq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-2-1xizbL.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CBFVjLl1.js";import"./index-CRLHPUw_.js";import"./index-WyVMRx0Y.js";import"./RechartsWrapper-BbuTxQX8.js";import"./axisSelectors-DpQnCAUq.js";import"./polarAxisSelectors-zoqiljhg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ybp5vOgC.js";import"./index-Bnm2rnhY.js";import"./index-xOGwNEHP.js";import"./renderedTicksSlice-BvHNMF1d.js";import"./index-DLIDaOxd.js";import"./fillDefinitions-C0LRStqN.js";import"./CartesianChart-CHcM0AC2.js";import"./chartDataContext-D4VkcqMK.js";import"./CategoricalChart-CQNXG4-L.js";import"./getRadiusAndStrokeWidthFromDot-N5XKQDiv.js";import"./Layer-fXjnh_Ub.js";import"./dataEntryStyles-BhtlkZv_.js";import"./Label-COanspfY.js";import"./Text-BPiyzv8j.js";import"./ZIndexLayer-Ds3u7zzC.js";import"./ActivePoints-BfwfRezb.js";import"./Dot-BU6jvBmj.js";import"./types-Bvjo7pxI.js";import"./activeStyles-BXhwpEv0.js";import"./useAnimationId-C-g0fPcj.js";import"./Symbols-DmX81-Ik.js";import"./symbol-Nws3EsZ-.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CMH2Wye7.js";import"./ActiveShapeUtils-D91j7FjT.js";import"./Curve-BmHcgOdA.js";import"./step-DJu0bsI1.js";import"./useZoomAwareAnimation-DqDXUaqz.js";import"./useEffectiveDataKey-CksSMp8A.js";const et={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},rt=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <defs>
            <pattern id="left" width="12" height="4" patternUnits="userSpaceOnUse">
              <rect width="4" height="4" fill="#8884d8" />
            </pattern>
            <pattern id="right" width="8" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#82ca9d" />
            </pattern>
          </defs>
          <Area type="monotone" dataKey="x" stroke="#8884d8" fillOpacity={1} fill="url(#left)" />
          <Area type="monotone" dataKey="y" stroke="#82ca9d" fillOpacity={1} fill="url(#right)" />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,rt as __namedExportsOrder,et as default};
