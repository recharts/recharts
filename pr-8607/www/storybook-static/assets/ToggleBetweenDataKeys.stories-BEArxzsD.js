import{r as p,R as t}from"./iframe-Bsiqf5L9.js";import{L as m}from"./LineChart-BHQ8N1b5.js";import{R as s}from"./zIndexSlice-BtFxdVVn.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-By6Ege6w.js";import{X as d}from"./XAxis-BcndHFGD.js";import{Y as y}from"./YAxis-CDBDFCVT.js";import{L as u}from"./Legend-CYzLs6Jx.js";import{L as h}from"./Line-FoJmleSJ.js";import{T as g}from"./Tooltip-SO7HUCZ-.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-VTogq3Nj.js";import"./resolveDefaultProps-RiLnAocm.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CHOwGOcT.js";import"./redux-toolkit.esm-Dw1QhBQ3.js";import"./index-Q9jHvu5G.js";import"./index-tuKCILw5.js";import"./polarAxisSelectors-mpL_KbA3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CzZoZ92C.js";import"./index-x54Nc6U7.js";import"./renderedTicksSlice-N2rXVHvr.js";import"./index-BEz1md2d.js";import"./fillDefinitions-CkkvUX9g.js";import"./CartesianChart-CbgVOqbr.js";import"./chartDataContext-0BvD4f3N.js";import"./CategoricalChart-DdHs2k1L.js";import"./CartesianAxis-DzyMJD6Y.js";import"./tags-1ets24TJ.js";import"./Layer-Dqt3Z0R9.js";import"./Text-jggmhcwn.js";import"./ZIndexLayer-DyICkgf2.js";import"./Label-B0UTO_3e.js";import"./types-DGxwMWLN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CKsZkyti.js";import"./symbol-DAiPaYKw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-C6E7KdT4.js";import"./Curve-CIh_YzAe.js";import"./step-BjEBKYKl.js";import"./useAnimationId-CauM5rrq.js";import"./dataEntryStyles-BCzacjsc.js";import"./ActivePoints-CMhoDKzc.js";import"./Dot-CKNUsqIP.js";import"./activeStyles-Bmyi1TBi.js";import"./ErrorBarContext-DWG1ku8A.js";import"./SetGraphicalItem-B2OES0_V.js";import"./ActiveShapeUtils-CkphYTFA.js";import"./useEffectiveDataKey-CkhX-iCr.js";import"./Cross-DTqkdpGY.js";import"./Rectangle-butS_t2J.js";import"./util-Dxo8gN5i.js";import"./Sector-DRXotpPN.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
