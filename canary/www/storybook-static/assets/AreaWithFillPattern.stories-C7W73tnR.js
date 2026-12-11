import{R as t}from"./iframe-LJm_XL5x.js";import{R as p}from"./zIndexSlice-6rLKyanl.js";import{C as m}from"./ComposedChart-BZkmuiPG.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as r}from"./Area-DXZMtGL2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ca4pVK7J.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CkMArQBO.js";import"./index-Dye4ps4i.js";import"./index-78ZqCwxm.js";import"./RechartsWrapper-NRLibnW_.js";import"./axisSelectors-BS-XHQ3q.js";import"./polarAxisSelectors-RiOZSGh0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-6M-Wf7MQ.js";import"./index-C7gxXl5e.js";import"./renderedTicksSlice-CQ346f-M.js";import"./index-DPl4MXck.js";import"./fillDefinitions-B3dkZxs5.js";import"./CartesianChart-BzTHTi0N.js";import"./chartDataContext-Bdn8FCFQ.js";import"./CategoricalChart-BQ_tS3Bp.js";import"./getRadiusAndStrokeWidthFromDot-DtVWIprs.js";import"./Layer-CDI8KSGp.js";import"./dataEntryStyles-sLMHSwFd.js";import"./Label-RWzVirRW.js";import"./Text-CjgnWT2l.js";import"./ZIndexLayer-B7D9Ohhg.js";import"./ActivePoints-CJVSbOUu.js";import"./Dot-2o6NG4JT.js";import"./types-D7w6TygR.js";import"./activeStyles-BPUmxxEl.js";import"./useAnimationId-CogZaPwI.js";import"./Symbols-CKf5cCf5.js";import"./symbol-CCupY1QW.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-ChCFU5uJ.js";import"./ActiveShapeUtils-CvjVjMX5.js";import"./Curve-CZ7gvxYc.js";import"./step-DzcC7qAj.js";import"./useEffectiveDataKey-rPNB9WhR.js";const tt={title:"Examples/cartesian/Area/With Fill Pattern"},[s,i]=[600,300],e={render:()=>t.createElement(p,{width:"100%",height:i},t.createElement(m,{width:s,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},t.createElement("defs",null,t.createElement("pattern",{id:"left",width:"12",height:"4",patternUnits:"userSpaceOnUse"},t.createElement("rect",{width:"4",height:"4",fill:"#8884d8"})),t.createElement("pattern",{id:"right",width:"8",height:"4",patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},t.createElement("rect",{width:"4",height:"4",fill:"#82ca9d"}))),t.createElement(r,{type:"monotone",dataKey:"x",stroke:"#8884d8",fillOpacity:1,fill:"url(#left)"}),t.createElement(r,{type:"monotone",dataKey:"y",stroke:"#82ca9d",fillOpacity:1,fill:"url(#right)"})))},et=["FillPattern"];var o,a,n;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};export{e as FillPattern,et as __namedExportsOrder,tt as default};
