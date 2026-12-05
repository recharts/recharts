import{r as p,R as t}from"./iframe-DIl9x_0W.js";import{L as n}from"./LineChart-CXly2LzB.js";import{R as s}from"./zIndexSlice-B1EHXo1A.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Z_Glqr33.js";import{X as d}from"./XAxis-BXKdTZan.js";import{Y as y}from"./YAxis-Db8itNIA.js";import{L as u}from"./Legend-RPwXGJvT.js";import{L as h}from"./Line-BVbx0ka7.js";import{T as g}from"./Tooltip-CW3eIe9A.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bs0D6z40.js";import"./resolveDefaultProps-B_faX1_J.js";import"./get-cmkoey9f.js";import"./axisSelectors-BmrgqjG8.js";import"./redux-toolkit.esm-v3OQ3olF.js";import"./index-B9j--xHa.js";import"./index-fGk-36LF.js";import"./polarAxisSelectors-8CjQevm7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BB83BF_-.js";import"./index-DlJi0wPg.js";import"./index-CbRen3FC.js";import"./renderedTicksSlice-CEJNwJ2Y.js";import"./index-BQkt_m0M.js";import"./fillDefinitions-v7uJFC5n.js";import"./CartesianChart-SKrFByJl.js";import"./chartDataContext-CL9LYuTC.js";import"./CategoricalChart-BLDVN-we.js";import"./CartesianAxis-RBkc6eFN.js";import"./Layer-BZ33bfBi.js";import"./Text-BcijOah4.js";import"./ZIndexLayer-D-xA7LfO.js";import"./Label-CWWEpB2N.js";import"./types-DJFgen4X.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-BacbO6wc.js";import"./symbol-lOJsz7yE.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Den_Dxrm.js";import"./uniqBy-EouXUz0m.js";import"./iteratee-ODtnKqqq.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BUTuM1w1.js";import"./Curve-DJX8unIR.js";import"./step-B-rH1FOt.js";import"./useZoomAwareAnimation-MCLlCvvZ.js";import"./dataEntryStyles-CJIJVy3Y.js";import"./ActivePoints-DrREonG2.js";import"./Dot-Bw4_-0Hn.js";import"./activeStyles-CSbfSjaZ.js";import"./useAnimationId-BOcYJ0x2.js";import"./ErrorBarContext-CBoXJ_nN.js";import"./SetGraphicalItem-BTG-GoK8.js";import"./ActiveShapeUtils-BKWDJTXZ.js";import"./useEffectiveDataKey-slRFackc.js";import"./Cross-DSjwRQoJ.js";import"./Rectangle-Boqi_o3T.js";import"./util-Dxo8gN5i.js";import"./Sector-63bDg7_h.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
