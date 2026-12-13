import{r as p,R as t}from"./iframe-B6H3bphw.js";import{L as m}from"./LineChart-5wHazRdL.js";import{R as s}from"./zIndexSlice-J6Ddc4B9.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BGSxao09.js";import{X as d}from"./XAxis-DHpxDDqE.js";import{Y as y}from"./YAxis-CZ4qZtH5.js";import{L as u}from"./Legend-B_fnlP14.js";import{L as h}from"./Line-BjUBgBRj.js";import{T as g}from"./Tooltip-DqHOOFLk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DpkwEj6E.js";import"./resolveDefaultProps-D3W1MoZg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-mOZs4BA2.js";import"./redux-toolkit.esm-CrNW_Pka.js";import"./index-7ythTWwE.js";import"./index-CKQTIciX.js";import"./polarAxisSelectors-C3tSrBxi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CwD4oQL-.js";import"./index-Dt7RZCgn.js";import"./renderedTicksSlice-DvqmGiCd.js";import"./index-BUKCsSym.js";import"./fillDefinitions-BQVlUd8F.js";import"./CartesianChart-ovhYKs8Y.js";import"./chartDataContext-Dq_yJGbk.js";import"./CategoricalChart-BmXx5Csf.js";import"./CartesianAxis-Bl-VEB1k.js";import"./tags-1ets24TJ.js";import"./Layer-BiZ52Bcs.js";import"./Text-avaXX_eO.js";import"./ZIndexLayer-DkCKluOn.js";import"./Label-Dq7RYP-P.js";import"./types-Cm_FJQL_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DbJt5h_4.js";import"./symbol-DDbwp39S.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BeOMHC_j.js";import"./Curve-PbBjn3nF.js";import"./step-POVQIkmF.js";import"./useAnimationId-BqCcgd1u.js";import"./dataEntryStyles-DefNvLNy.js";import"./ActivePoints-B_iBUcLG.js";import"./Dot-B4CN4eaU.js";import"./activeStyles-D7MF3caF.js";import"./ErrorBarContext-BJndqQb5.js";import"./SetGraphicalItem-CroY5ty6.js";import"./ActiveShapeUtils-wgwY1PVx.js";import"./useEffectiveDataKey-Bwe9h3Y1.js";import"./Cross-CpCSDtQx.js";import"./Rectangle-BGKWef3p.js";import"./util-Dxo8gN5i.js";import"./Sector-CCrNmWFW.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
