import{r as p,R as t}from"./iframe-BZvJ1PM7.js";import{L as n}from"./LineChart-B0zfLg0i.js";import{R as s}from"./zIndexSlice-C-GiFEVG.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D6OzVW3x.js";import{X as d}from"./XAxis-TRIdngzh.js";import{Y as y}from"./YAxis-BZqH_ii5.js";import{L as u}from"./Legend-BSBqx1qM.js";import{L as h}from"./Line-Cwx5u5_x.js";import{T as g}from"./Tooltip-CNHcAUhF.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dk-HdjXm.js";import"./resolveDefaultProps-DGmd7J6b.js";import"./get-cmkoey9f.js";import"./axisSelectors-DSTvNXje.js";import"./redux-toolkit.esm-BDtH1X8R.js";import"./index-BtXYmnGB.js";import"./index-BUuvhhVH.js";import"./polarAxisSelectors-B7OhplEi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DH-Qleto.js";import"./index-DlsOTnqa.js";import"./index-Dn9O9r4e.js";import"./renderedTicksSlice-qxrocVJv.js";import"./index-Bax8DsWb.js";import"./fillDefinitions-B2BAUBhN.js";import"./CartesianChart-Dvkb8LSg.js";import"./chartDataContext-DO502E5z.js";import"./CategoricalChart-BKvy85zs.js";import"./CartesianAxis-DPvYgiCW.js";import"./Layer-Dnf8nPwn.js";import"./Text-FmpLt8Cr.js";import"./ZIndexLayer-hL0SmK00.js";import"./Label-BoVTj495.js";import"./types-WVK27M0H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-C1xQBc83.js";import"./symbol-D_Ma09Cd.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bh8OwQM6.js";import"./uniqBy-CbH-PTF7.js";import"./iteratee-CI_qFSmI.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BoIK2xZ1.js";import"./Curve-CrIk8KNx.js";import"./step-DMsw7KKb.js";import"./useZoomAwareAnimation-BF8isBFK.js";import"./dataEntryStyles-oXX26DHp.js";import"./ActivePoints-Buy9VTzA.js";import"./Dot-Df-7l-O2.js";import"./activeStyles-DsjY3PjB.js";import"./useAnimationId-Dbyj16JX.js";import"./ErrorBarContext-CzHdDCLf.js";import"./SetGraphicalItem-BnmO-A6A.js";import"./ActiveShapeUtils-BJGYi4fc.js";import"./useEffectiveDataKey-C1IiMlcY.js";import"./Cross-D3fKzxWB.js";import"./Rectangle-CD-fMCpS.js";import"./util-Dxo8gN5i.js";import"./Sector-CopAoZG1.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
