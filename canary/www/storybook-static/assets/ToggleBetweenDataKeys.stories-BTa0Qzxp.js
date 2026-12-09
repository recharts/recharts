import{r as p,R as t}from"./iframe-BKGJjFnC.js";import{L as m}from"./LineChart-BcMFdc-U.js";import{R as s}from"./zIndexSlice-BiAifgCT.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BQHzfBS-.js";import{X as d}from"./XAxis-Bn_ez5z0.js";import{Y as y}from"./YAxis-C0eZ9I1x.js";import{L as u}from"./Legend-D04EKDdM.js";import{L as h}from"./Line-7670FIn1.js";import{T as g}from"./Tooltip-B_0DrOc5.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C4p7XybG.js";import"./resolveDefaultProps-BKOrA6TO.js";import"./get-DkFe6FfX.js";import"./axisSelectors-D4E5BNrB.js";import"./redux-toolkit.esm-B8_ZRrOU.js";import"./index-DTmK0uWN.js";import"./index-CMji2Oew.js";import"./polarAxisSelectors-Db_niTfN.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DUHiiU4S.js";import"./index-B1u2Jduj.js";import"./renderedTicksSlice-DzGtIJeK.js";import"./index-CmaQj0-2.js";import"./fillDefinitions-w3X5B2wL.js";import"./CartesianChart-D-Lj7L5n.js";import"./chartDataContext-eicXhT1b.js";import"./CategoricalChart-dqq0SJJ3.js";import"./CartesianAxis-D3uQ236U.js";import"./tags-1ets24TJ.js";import"./Layer-BDPZfIoX.js";import"./Text--IS52FDy.js";import"./ZIndexLayer-DCPOrcaw.js";import"./Label-CGWji9dC.js";import"./types-CwBHeChl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Ckh_JpNO.js";import"./symbol-CX5-4cGS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-ByRrZBUb.js";import"./Curve-DwX0h7P3.js";import"./step-CapgKn69.js";import"./useAnimationId-COQFA1mP.js";import"./dataEntryStyles-DgzChN0y.js";import"./ActivePoints-D18-uaGj.js";import"./Dot-93zpbuSo.js";import"./activeStyles-WWAobHtA.js";import"./ErrorBarContext-BZ4w27Ep.js";import"./SetGraphicalItem-Bq-gJoYF.js";import"./ActiveShapeUtils-DoY7ODZj.js";import"./useEffectiveDataKey-n1mgwaTX.js";import"./Cross-BGI458TY.js";import"./Rectangle-BdOOEwpu.js";import"./util-Dxo8gN5i.js";import"./Sector-dNCj00S_.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
