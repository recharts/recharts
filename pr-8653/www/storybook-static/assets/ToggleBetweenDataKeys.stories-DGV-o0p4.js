import{r as p,R as t}from"./iframe-Csh2hebI.js";import{L as m}from"./LineChart-C0asAhyn.js";import{R as s}from"./zIndexSlice-i3BjWj5T.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-jwgemO9k.js";import{X as d}from"./XAxis-Dc47MH4c.js";import{Y as y}from"./YAxis-DRE7c8rc.js";import{L as u}from"./Legend-DxpYdhhD.js";import{L as h}from"./Line-Wb_3eHhx.js";import{T as g}from"./Tooltip-DGhYp3ot.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BBKTThCI.js";import"./resolveDefaultProps-BYG2R4-X.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C39xnWX_.js";import"./redux-toolkit.esm-B4jwP1ga.js";import"./index-DBFhoFHU.js";import"./index-jtJa743l.js";import"./polarAxisSelectors-B40bPghv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D74CJEtD.js";import"./index-BY_L_qiX.js";import"./renderedTicksSlice-B87m21uZ.js";import"./index-CSqi8GqJ.js";import"./fillDefinitions-DfrF0cfB.js";import"./CartesianChart-BdoL9iSo.js";import"./chartDataContext-D1_wqnL2.js";import"./CategoricalChart-C4_Oi4s6.js";import"./CartesianAxis-DoLb5vC5.js";import"./tags-1ets24TJ.js";import"./Layer-CXBW94ue.js";import"./Text-CMl7MdJ2.js";import"./ZIndexLayer-Blp17-dS.js";import"./Label-BsRiHCho.js";import"./types-DJ0JcTQ6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-C4E3cPOA.js";import"./symbol-BRyXCczP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-Bocp9-RT.js";import"./dataEntryStyles-5QZITI0V.js";import"./Curve-AGEqhxKL.js";import"./step-DV-2mSQ4.js";import"./useAnimationId-D8nxJkPr.js";import"./ActivePoints-9mibFM7-.js";import"./Dot-Cxc8Zo_S.js";import"./activeStyles-Bq4_vqIS.js";import"./ErrorBarContext-BQBIzBDM.js";import"./SetGraphicalItem-S7riCo3r.js";import"./ActiveShapeUtils-D9bzYGSg.js";import"./useEffectiveDataKey-veSpOnD7.js";import"./Cross-CbpZqZGb.js";import"./Rectangle-aTikb_XL.js";import"./util-Dxo8gN5i.js";import"./Sector-CYAXu-RV.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
