import{r as p,R as t}from"./iframe-DKMGBKFl.js";import{L as n}from"./LineChart-DtJydAWn.js";import{R as s}from"./zIndexSlice-BlsZgMjd.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-uRlIBFFC.js";import{X as d}from"./XAxis-CbnGG0uC.js";import{Y as y}from"./YAxis-BMnDLHpm.js";import{L as u}from"./Legend-Ipcf1Xes.js";import{L as h}from"./Line-BMeLjNi_.js";import{T as g}from"./Tooltip-Czlvi1MU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BTrG7XLY.js";import"./resolveDefaultProps-7WGD5vlO.js";import"./get-cmkoey9f.js";import"./axisSelectors-DgrAEGTT.js";import"./redux-toolkit.esm-vVkjFjVU.js";import"./index-ClYYZqn9.js";import"./index-Bl8xjZrp.js";import"./polarAxisSelectors-CpJD2XBZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6HtGRqq.js";import"./index-DQUAPoms.js";import"./index-B9D8XdW9.js";import"./renderedTicksSlice-BQmA5qmF.js";import"./index-Cb6FffXQ.js";import"./fillDefinitions-CbZK-S98.js";import"./CartesianChart-CXzFcM0C.js";import"./chartDataContext-Bc53rWs8.js";import"./CategoricalChart-Bvwv-0Kj.js";import"./CartesianAxis-hIIWFBkG.js";import"./Layer-D1WZwaEv.js";import"./Text-PGrFxuVK.js";import"./ZIndexLayer-Baet8OZ8.js";import"./Label-DUyF6m7m.js";import"./types-Ctzc-WQt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-Ds2djPhs.js";import"./symbol-CIQ-2CpU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dgh0DjIb.js";import"./uniqBy-D3mWUX17.js";import"./iteratee-BV3NV5cQ.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-1E6ty559.js";import"./Curve-BajXNJDX.js";import"./step--6J_-lLj.js";import"./useZoomAwareAnimation-CuOdJ8ww.js";import"./dataEntryStyles-WNo3rvZC.js";import"./ActivePoints-Cscslpkf.js";import"./Dot-D9OiJPXY.js";import"./activeStyles-ChlP-lQM.js";import"./useAnimationId-1o6HbQyU.js";import"./ErrorBarContext-DuvEDzOG.js";import"./SetGraphicalItem-D9WLFsyE.js";import"./ActiveShapeUtils-DTY9OunA.js";import"./useEffectiveDataKey-CkEaZ-Lo.js";import"./Cross-CPtzwDrv.js";import"./Rectangle-GO8PmSBd.js";import"./util-Dxo8gN5i.js";import"./Sector-VMimuA0h.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
