import{r as p,R as t}from"./iframe-B-4lIUrX.js";import{L as m}from"./LineChart-D9Iz_eNp.js";import{R as s}from"./zIndexSlice-M3abd5QA.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-y0dVWwzX.js";import{X as d}from"./XAxis-DlOj5n5D.js";import{Y as y}from"./YAxis-ByGHuqL9.js";import{L as u}from"./Legend-DXX0rrv4.js";import{L as h}from"./Line-D1s3ZQQB.js";import{T as g}from"./Tooltip-nOn3PWJH.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C6bUg9Wi.js";import"./resolveDefaultProps-6xMyq9DV.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CfC0eKom.js";import"./redux-toolkit.esm-Dd4fRZRk.js";import"./index-D5lg4aPn.js";import"./index-DDweXulz.js";import"./polarAxisSelectors-BGXI3EQU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DMQkhi2g.js";import"./index-Ds9bTVCl.js";import"./renderedTicksSlice-DHoG2SEW.js";import"./index--0jv5TQJ.js";import"./fillDefinitions-Ba8Eezka.js";import"./CartesianChart-Boc3hsoe.js";import"./chartDataContext-BiBaMssL.js";import"./CategoricalChart-Bi2IhGDQ.js";import"./CartesianAxis-B43_A_rf.js";import"./tags-1ets24TJ.js";import"./Layer-0PaCePYi.js";import"./Text-CpGl_oOM.js";import"./ZIndexLayer-CnoJRpAl.js";import"./Label-_bk5rHho.js";import"./types-C6eHMWrO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-ruvq7Dd4.js";import"./symbol-C2nsMsV3.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-DW1O3LE6.js";import"./dataEntryStyles-z7w60sx5.js";import"./Curve-C8eq7SFx.js";import"./step-B9nJPSv5.js";import"./useAnimationId-C_ZVV1jx.js";import"./ActivePoints-Cnrv2fD1.js";import"./Dot-DXWSv9Fu.js";import"./activeStyles-CYHXuh49.js";import"./ErrorBarContext-DAGpRBB3.js";import"./SetGraphicalItem-BzDkjmK2.js";import"./ActiveShapeUtils-DVoMolNB.js";import"./useEffectiveDataKey-bOGLaZ_Q.js";import"./Cross-vtouWMHi.js";import"./Rectangle-DMracUUN.js";import"./util-Dxo8gN5i.js";import"./Sector-Cs_FpMzn.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
