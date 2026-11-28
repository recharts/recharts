import{r as p,R as t}from"./iframe-BdpCzGqu.js";import{L as n}from"./LineChart-BxcAgpA8.js";import{R as s}from"./zIndexSlice-DayV1G5v.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DCo77vjl.js";import{X as d}from"./XAxis-NN7PdKOY.js";import{Y as y}from"./YAxis-B2Tkb1sD.js";import{L as u}from"./Legend-2ep7GJhG.js";import{L as h}from"./Line-C4U3CHmi.js";import{T as g}from"./Tooltip-funRBCgb.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DkGCsAhd.js";import"./resolveDefaultProps-D1p0wi-3.js";import"./get-CjriyByo.js";import"./axisSelectors-D_X1DQPD.js";import"./redux-toolkit.esm-C1ya2Wlg.js";import"./index-DQ4v35bN.js";import"./index-CqNZ9ldg.js";import"./polarAxisSelectors-CtV-vhMj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BX1aDndF.js";import"./index-CE9lIKsR.js";import"./index-nNnnvDWz.js";import"./renderedTicksSlice-BLCcjwa_.js";import"./index-C5JhnkJx.js";import"./fillDefinitions-BJyScwPN.js";import"./CartesianChart-DxXz6ODV.js";import"./chartDataContext-BTQoufxn.js";import"./CategoricalChart-CCmyjZdZ.js";import"./CartesianAxis-DhVkLf9p.js";import"./Layer-D0xDKWeu.js";import"./Text-D7WLjuUi.js";import"./ZIndexLayer-BkQKyrx2.js";import"./Label-bYXYNfoE.js";import"./types-CE7IHah8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-CIwhmlGO.js";import"./symbol-BiuKElIR.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DkGpDXEs.js";import"./uniqBy-CmP_KEXj.js";import"./iteratee-B7ur_06z.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-C87bW0pc.js";import"./Curve-B-N7yjAP.js";import"./step-DiChhlLk.js";import"./dataEntryStyles-Dqlrlsux.js";import"./ActivePoints-9ZUR0vZL.js";import"./Dot-Dy1JwoVv.js";import"./activeStyles-DZO2l5xV.js";import"./useAnimationId-DpnKdLqL.js";import"./ErrorBarContext-XaPST0ve.js";import"./SetGraphicalItem-FxQgH1LC.js";import"./ActiveShapeUtils-BKNAmvDg.js";import"./useEffectiveDataKey-F0ltcMZE.js";import"./Cross-CGWs1OeM.js";import"./Rectangle-C_f2HfPE.js";import"./util-Dxo8gN5i.js";import"./Sector-ERnc7xO1.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
