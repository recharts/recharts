import{R as t}from"./iframe-DIl9x_0W.js";import{x as a}from"./RechartsWrapper-Bs0D6z40.js";import{R as p}from"./zIndexSlice-B1EHXo1A.js";import{C as n}from"./ComposedChart-CINizHxm.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BVbx0ka7.js";import{X as l}from"./XAxis-BXKdTZan.js";import{Y as h}from"./YAxis-Db8itNIA.js";import{L as c}from"./Legend-RPwXGJvT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B_faX1_J.js";import"./get-cmkoey9f.js";import"./axisSelectors-BmrgqjG8.js";import"./redux-toolkit.esm-v3OQ3olF.js";import"./index-B9j--xHa.js";import"./index-fGk-36LF.js";import"./polarAxisSelectors-8CjQevm7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BB83BF_-.js";import"./index-DlJi0wPg.js";import"./index-CbRen3FC.js";import"./renderedTicksSlice-CEJNwJ2Y.js";import"./index-BQkt_m0M.js";import"./fillDefinitions-v7uJFC5n.js";import"./CartesianChart-SKrFByJl.js";import"./chartDataContext-CL9LYuTC.js";import"./CategoricalChart-BLDVN-we.js";import"./getRadiusAndStrokeWidthFromDot-BUTuM1w1.js";import"./Layer-BZ33bfBi.js";import"./Curve-DJX8unIR.js";import"./types-DJFgen4X.js";import"./step-B-rH1FOt.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-MCLlCvvZ.js";import"./dataEntryStyles-CJIJVy3Y.js";import"./Label-CWWEpB2N.js";import"./Text-BcijOah4.js";import"./ZIndexLayer-D-xA7LfO.js";import"./ActivePoints-DrREonG2.js";import"./Dot-Bw4_-0Hn.js";import"./activeStyles-CSbfSjaZ.js";import"./useAnimationId-BOcYJ0x2.js";import"./Symbols-BacbO6wc.js";import"./symbol-lOJsz7yE.js";import"./ErrorBarContext-CBoXJ_nN.js";import"./SetGraphicalItem-BTG-GoK8.js";import"./ActiveShapeUtils-BKWDJTXZ.js";import"./useEffectiveDataKey-slRFackc.js";import"./CartesianAxis-RBkc6eFN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-Den_Dxrm.js";import"./uniqBy-EouXUz0m.js";import"./iteratee-ODtnKqqq.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
