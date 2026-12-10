import{r as p,R as t}from"./iframe-A-foZta4.js";import{L as m}from"./LineChart-CrzUsXYx.js";import{R as s}from"./zIndexSlice-C5qbPKzZ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-qgLRxpFo.js";import{X as d}from"./XAxis-DlAptGka.js";import{Y as y}from"./YAxis-D7GJ44fm.js";import{L as u}from"./Legend-GysJckY7.js";import{L as h}from"./Line-BMOKk6FA.js";import{T as g}from"./Tooltip-DZENwYTH.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-yoyIfqnz.js";import"./resolveDefaultProps-BGnmI2y3.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BaRNDyuJ.js";import"./redux-toolkit.esm-o1XZ-uQ8.js";import"./index-3E39IIjm.js";import"./index-Cpt_Cdkb.js";import"./polarAxisSelectors-CYq6Onjv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9Tuf-qP.js";import"./index-Bj7HWga0.js";import"./renderedTicksSlice-CL0s9C_d.js";import"./index-BJaUbOTx.js";import"./fillDefinitions-BCXSagno.js";import"./CartesianChart-DDP13SYN.js";import"./chartDataContext-D8h7tiPx.js";import"./CategoricalChart-B0AI6LQ8.js";import"./CartesianAxis-DDa77Ydo.js";import"./tags-1ets24TJ.js";import"./Layer--ZX55jr7.js";import"./Text-DEPkMtKQ.js";import"./ZIndexLayer-CxCwf7TH.js";import"./Label-wBjqI8hd.js";import"./types-V-ms4sQE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DVB3KGbt.js";import"./symbol-Bs5H7Cl7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-699FVeGr.js";import"./Curve-BdgdtXfk.js";import"./step-B9XlgjqW.js";import"./useAnimationId-Dd1KTuBe.js";import"./dataEntryStyles-DEvbnSqt.js";import"./ActivePoints-DIV9-T5x.js";import"./Dot-DsA6kBOn.js";import"./activeStyles-B501Fqla.js";import"./ErrorBarContext-CwL0OWdD.js";import"./SetGraphicalItem-BYtf4k54.js";import"./ActiveShapeUtils-DRBTVhoK.js";import"./useEffectiveDataKey-D_Pzn0Hy.js";import"./Cross-Ch58jAkn.js";import"./Rectangle-B6BFMXpZ.js";import"./util-Dxo8gN5i.js";import"./Sector-CNXfMNnj.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
