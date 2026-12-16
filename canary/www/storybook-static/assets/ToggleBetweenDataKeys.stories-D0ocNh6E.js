import{r as p,R as t}from"./iframe-BIhbIIO3.js";import{L as m}from"./LineChart-B_A8ZpWM.js";import{R as s}from"./zIndexSlice-K47-P8dZ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B3-S7lMt.js";import{X as d}from"./XAxis-BdLGtB_M.js";import{Y as y}from"./YAxis-CPf8e2EP.js";import{L as u}from"./Legend-5hnu1e04.js";import{L as h}from"./Line-C9H1pJ8X.js";import{T as g}from"./Tooltip-C8Rpe5bG.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bk4tSFUi.js";import"./resolveDefaultProps-BWmQZNrv.js";import"./get-DkFe6FfX.js";import"./axisSelectors-VVXvaH2V.js";import"./redux-toolkit.esm-B90ydxYX.js";import"./index-C-qtlBRV.js";import"./index-Bdt5goKR.js";import"./polarAxisSelectors-Cfc7Lsrm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-O2M0RtZP.js";import"./index-ARnUtcwK.js";import"./renderedTicksSlice-B6krMquY.js";import"./index-B4iZSpQo.js";import"./fillDefinitions-wWdzyFCn.js";import"./CartesianChart-CxFW__ov.js";import"./chartDataContext-Bj5QoBPw.js";import"./CategoricalChart-Dd9Rh9JI.js";import"./CartesianAxis-D3J1TIz6.js";import"./tags-1ets24TJ.js";import"./Layer-Dbsvg8Tr.js";import"./Text-DWrrVuzo.js";import"./ZIndexLayer-B_2WS7je.js";import"./Label-D3wp83bo.js";import"./types-BoCec363.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Crdc9ijv.js";import"./symbol-CbNZKr0m.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CZ4oCJc8.js";import"./Curve-Cqae-5a2.js";import"./step-BK8iabkU.js";import"./useAnimationId-B5oZ9mXS.js";import"./dataEntryStyles--WVJL8K6.js";import"./ActivePoints-B4s1zadd.js";import"./Dot-BkXMaDyA.js";import"./activeStyles-DTuJQvym.js";import"./ErrorBarContext-DNU2Fith.js";import"./SetGraphicalItem-BKOvnvti.js";import"./ActiveShapeUtils-BBaL-e3p.js";import"./useEffectiveDataKey-D7khUh-T.js";import"./Cross-BKyfhgYy.js";import"./Rectangle-B_zqwh8E.js";import"./util-Dxo8gN5i.js";import"./Sector-DZMXy6is.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
