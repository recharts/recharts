import{r as p,R as t}from"./iframe-CRcOPndz.js";import{L as m}from"./LineChart-DD3aL_Fd.js";import{R as s}from"./zIndexSlice-E-NBtWRb.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-sc8xfypt.js";import{X as d}from"./XAxis-BZ8YWTvn.js";import{Y as y}from"./YAxis-CF8LERvk.js";import{L as u}from"./Legend-DswDfJ2N.js";import{L as h}from"./Line-4Kq5tcwt.js";import{T as g}from"./Tooltip-Dy-Xy7ct.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Cs9HoAt_.js";import"./resolveDefaultProps-CiALNuAM.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cdumai8d.js";import"./redux-toolkit.esm-Cz8fGDm0.js";import"./index-ynIGpIVr.js";import"./index-B6Is_bap.js";import"./polarAxisSelectors-Ds_-SnIZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DVicNxsl.js";import"./index-D6JbMjpb.js";import"./renderedTicksSlice-ClxUjj1q.js";import"./index-DckI20Gt.js";import"./fillDefinitions-BoOg7abR.js";import"./CartesianChart-BU9PZ8gK.js";import"./chartDataContext-CkgdWxLy.js";import"./CategoricalChart-CqCoIvYa.js";import"./CartesianAxis-C2WTVWDc.js";import"./tags-1ets24TJ.js";import"./Layer-z1eH24_r.js";import"./Text-CI_IsRtu.js";import"./ZIndexLayer-DzHyeAlv.js";import"./Label-Bgob1Obc.js";import"./types-DFkFDlHZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BXENQ6zr.js";import"./symbol-DY4ENszU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-DQ0xMcUd.js";import"./Curve-BibLWTYT.js";import"./step-CVD9dObu.js";import"./useAnimationId-mJKbDU_l.js";import"./dataEntryStyles-CL-kIqqf.js";import"./ActivePoints-B7YpUsQW.js";import"./Dot-Dxb7HHde.js";import"./activeStyles-DTcfMcOX.js";import"./ErrorBarContext-BcJ-oHVN.js";import"./SetGraphicalItem-BGNdcXkB.js";import"./ActiveShapeUtils-uwWTF8k5.js";import"./useEffectiveDataKey-YfX4cK1J.js";import"./Cross-Dr9ncXFN.js";import"./Rectangle-D3CjhytI.js";import"./util-Dxo8gN5i.js";import"./Sector-D5sLyexe.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
