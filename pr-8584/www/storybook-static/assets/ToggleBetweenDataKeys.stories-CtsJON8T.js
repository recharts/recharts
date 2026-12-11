import{r as p,R as t}from"./iframe-uwDW6NoI.js";import{L as m}from"./LineChart-DwDZVqxf.js";import{R as s}from"./zIndexSlice-DoAMPkgv.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BgUypfju.js";import{X as d}from"./XAxis-nnzbLD9S.js";import{Y as y}from"./YAxis-C6rNEHkp.js";import{L as u}from"./Legend-DXcliJBs.js";import{L as h}from"./Line-DIasQ4JH.js";import{T as g}from"./Tooltip-BBRYrUaE.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BbgbFK98.js";import"./resolveDefaultProps-ulGqHn6N.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CU7xrWSf.js";import"./redux-toolkit.esm-k-1BBv53.js";import"./index-No_Qmxcw.js";import"./index-BW1VW1HC.js";import"./polarAxisSelectors-Cc5TwOFZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BYiNC_lx.js";import"./index-BR6sEV9u.js";import"./renderedTicksSlice-Bygg8jKB.js";import"./index-vM6wvTgt.js";import"./fillDefinitions-Bp1tktpD.js";import"./CartesianChart-CDpKUAYw.js";import"./chartDataContext-BJavY9tC.js";import"./CategoricalChart-BiIeYl5a.js";import"./CartesianAxis-CvEFoCYh.js";import"./tags-1ets24TJ.js";import"./Layer-BjEcGSh2.js";import"./Text-D8iqXnIf.js";import"./ZIndexLayer-C3saCtSp.js";import"./Label-BB6Z9AnJ.js";import"./types-BN6Q_LNh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-mVWgwi2D.js";import"./symbol-CE_Ir_IW.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Cp_RiBbj.js";import"./Curve-hLUXsxoG.js";import"./step-DZ-x1eB9.js";import"./useAnimationId-CRu7IZLI.js";import"./dataEntryStyles-tXAuLrNF.js";import"./ActivePoints-B5xS_w82.js";import"./Dot-Dd96e_K-.js";import"./activeStyles-DYE_jiaq.js";import"./ErrorBarContext-BtS8vzkd.js";import"./SetGraphicalItem-LUugLiDy.js";import"./ActiveShapeUtils-CsgE729s.js";import"./useEffectiveDataKey-ClOkgdKX.js";import"./Cross-z6bAc3Cu.js";import"./Rectangle-BHne0auA.js";import"./util-Dxo8gN5i.js";import"./Sector-C2OqH1qq.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
