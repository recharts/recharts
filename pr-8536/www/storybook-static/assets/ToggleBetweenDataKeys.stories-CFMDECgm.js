import{r as p,R as t}from"./iframe-C39XAXSE.js";import{L as m}from"./LineChart-CgDlhgvG.js";import{R as s}from"./zIndexSlice-KZTZgzUz.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C-aUc2rX.js";import{X as d}from"./XAxis-DDh-SPN7.js";import{Y as y}from"./YAxis-BmfClZ49.js";import{L as u}from"./Legend-DUngly6z.js";import{L as h}from"./Line-9fcfIMbt.js";import{T as g}from"./Tooltip-D1UDGjda.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B9qS9PVQ.js";import"./resolveDefaultProps-D_OHKrjC.js";import"./get-DleaNqK5.js";import"./axisSelectors-BP2sgXgi.js";import"./redux-toolkit.esm-B7gXil2i.js";import"./index-DkdV1SA8.js";import"./index-E67Nn2U5.js";import"./polarAxisSelectors-BVry1cFe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C8p-dO9Y.js";import"./index-DkzdllN7.js";import"./renderedTicksSlice-Bals52Nd.js";import"./index-W9EzK7UD.js";import"./fillDefinitions-TbCoCAeC.js";import"./CartesianChart-CPymeKzW.js";import"./chartDataContext-DTofVs67.js";import"./CategoricalChart-DYB4t47V.js";import"./CartesianAxis-BNWFL4KL.js";import"./Layer-CnL6sJpH.js";import"./Text-DIiegtv2.js";import"./ZIndexLayer-DbFSY22B.js";import"./Label-DEoliWcL.js";import"./types-D0t4ShoG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./Symbols-Bw7TzcLW.js";import"./symbol-Bdcw3aZv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Cm4aaoUY.js";import"./Curve-BQO4SVRh.js";import"./step-G2tIeq8g.js";import"./useAnimationId-DU3K70Kk.js";import"./dataEntryStyles-C31z5gfd.js";import"./ActivePoints-DozOiIqQ.js";import"./Dot-bRJfAdYb.js";import"./activeStyles-CBZf9DuR.js";import"./ErrorBarContext-C6kH1z1i.js";import"./SetGraphicalItem-DsixadOi.js";import"./ActiveShapeUtils-Dh55jj7y.js";import"./useEffectiveDataKey-mgen9lvF.js";import"./Cross-CS5n_uH_.js";import"./Rectangle-B1_qqL0_.js";import"./util-Dxo8gN5i.js";import"./Sector-DXOcYFRa.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
