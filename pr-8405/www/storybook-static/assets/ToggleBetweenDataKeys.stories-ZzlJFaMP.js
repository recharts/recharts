import{r as p,R as t}from"./iframe-B5gDZdJ6.js";import{L as n}from"./LineChart-CkVx73mo.js";import{R as s}from"./zIndexSlice-De0UEb4i.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CJVQt3KU.js";import{X as d}from"./XAxis-D9c6FkaK.js";import{Y as y}from"./YAxis-DbhgCXPt.js";import{L as u}from"./Legend-BiOJGdMB.js";import{L as h}from"./Line-CeaDQPSJ.js";import{T as g}from"./Tooltip-HLqo54Lx.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DmRWmWa4.js";import"./resolveDefaultProps-JGlHDO4Q.js";import"./get-cmkoey9f.js";import"./axisSelectors-PqraCkCz.js";import"./redux-toolkit.esm-BUdo2QxC.js";import"./index-Cvl1rCzQ.js";import"./index-_KTIbN_h.js";import"./polarAxisSelectors-DwR4aeS8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CusdIQBF.js";import"./index-DxdHSYSM.js";import"./index-Bdfz6LW7.js";import"./renderedTicksSlice-ytPcz_9b.js";import"./index-B4BILKb8.js";import"./fillDefinitions-Bwl4qz_p.js";import"./CartesianChart-JbdPMehB.js";import"./chartDataContext-P8X1kP1S.js";import"./CategoricalChart-DPybnxpq.js";import"./CartesianAxis-0AMLv42x.js";import"./Layer-BmyQDs10.js";import"./Text-CHmMZPD5.js";import"./ZIndexLayer-D4cNCNlC.js";import"./Label-CvS1scfC.js";import"./types-CoQ-r3jI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CD7OAcdg.js";import"./symbol-CNmvlEba.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C7Nwy1X4.js";import"./uniqBy-t7ErLZtv.js";import"./iteratee-Bj0e5Tg7.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DFWe4ywb.js";import"./Curve-pR5eYFex.js";import"./step-FJqD-u-p.js";import"./useZoomAwareAnimation-D9CWBFDf.js";import"./dataEntryStyles-BBiDz2Wp.js";import"./ActivePoints-NcEWc2IP.js";import"./Dot-xBXxGPnU.js";import"./activeStyles-BJXYNeHf.js";import"./useAnimationId-Bo8K4May.js";import"./ErrorBarContext-CmF6j8Fe.js";import"./SetGraphicalItem-DvG7pfje.js";import"./ActiveShapeUtils-xEZaao2I.js";import"./useEffectiveDataKey-NCvVgOOs.js";import"./Cross-IR9orUBZ.js";import"./Rectangle-CZhBcg_6.js";import"./util-Dxo8gN5i.js";import"./Sector-Bzm7b-jh.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
