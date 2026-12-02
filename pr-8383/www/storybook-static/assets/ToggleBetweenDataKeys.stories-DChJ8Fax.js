import{r as p,R as t}from"./iframe-CnHBErZP.js";import{L as n}from"./LineChart-GW1sNOdE.js";import{R as s}from"./zIndexSlice-D8bRGdqu.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B35d4STX.js";import{X as d}from"./XAxis-D5G7_rSG.js";import{Y as y}from"./YAxis-D3JoOyU-.js";import{L as u}from"./Legend-BMnAC4sX.js";import{L as h}from"./Line-CRLB4eJG.js";import{T as g}from"./Tooltip-DqEVoetp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BsOIxC0T.js";import"./resolveDefaultProps-DFuZL2FR.js";import"./get-cmkoey9f.js";import"./axisSelectors-CPEkDDl9.js";import"./redux-toolkit.esm-B0TdJgHx.js";import"./index-C0wEowCW.js";import"./index-Igi17d_M.js";import"./polarAxisSelectors-CFlGBGns.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BN4FGTtD.js";import"./index-DKAiSXlQ.js";import"./index-ZhcGyP8v.js";import"./renderedTicksSlice-CeoIg3_0.js";import"./index-BE9_dK_V.js";import"./fillDefinitions-D8DiO8sh.js";import"./CartesianChart-Cw7BBLV6.js";import"./chartDataContext-cqu8cDje.js";import"./CategoricalChart-DEovEIRw.js";import"./CartesianAxis-CiI3ApCM.js";import"./Layer-gGVSn6_D.js";import"./Text-BLVvkBGv.js";import"./ZIndexLayer-B1gQQKU0.js";import"./Label-DBO28X7V.js";import"./types-DeXIhCLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-aPwTak1X.js";import"./symbol-OLhKE67T.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DzKQVG1O.js";import"./uniqBy-C6QbutsO.js";import"./iteratee-CGcbAvHF.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DUQWvfBa.js";import"./Curve-DlR6rGE8.js";import"./step-ByHZyFYS.js";import"./useZoomAwareAnimation-C9mZoGjB.js";import"./dataEntryStyles-B80gy-7p.js";import"./ActivePoints-COhIGSuA.js";import"./Dot-DqgRkjzF.js";import"./activeStyles-CdT17Vc2.js";import"./useAnimationId-D7i8gVLi.js";import"./ErrorBarContext-D-3fIrTf.js";import"./SetGraphicalItem-BLFArc4k.js";import"./ActiveShapeUtils-BglqV0BD.js";import"./useEffectiveDataKey-Br8WJoO1.js";import"./Cross-EBHRKDb2.js";import"./Rectangle-DFFEcJSB.js";import"./util-Dxo8gN5i.js";import"./Sector-kLZTWH9w.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
