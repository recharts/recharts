import{r as p,R as t}from"./iframe-C6rtdvrr.js";import{L as m}from"./LineChart-D9rR0qK9.js";import{R as s}from"./zIndexSlice-CAtbq6kZ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BfA4po1L.js";import{X as d}from"./XAxis-DQIG-gZJ.js";import{Y as y}from"./YAxis-DuQ0HEAf.js";import{L as u}from"./Legend-Bf6Dzoac.js";import{L as h}from"./Line-BmHAJDFs.js";import{T as g}from"./Tooltip-BzJ1ry76.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C6iFmszv.js";import"./resolveDefaultProps-D_TYd-U8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C__LBaES.js";import"./redux-toolkit.esm-BJJWI0fs.js";import"./index-C-3Q-qhz.js";import"./index-DRIVojrj.js";import"./polarAxisSelectors-_YbKHbOK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-MNt2Kaw9.js";import"./index-BpDtn1Ab.js";import"./renderedTicksSlice-C4i5u1o2.js";import"./index-DX7c2QvY.js";import"./fillDefinitions-D9Y3d7U0.js";import"./CartesianChart-BGXm9iJ5.js";import"./chartDataContext-Cy2bhdzf.js";import"./CategoricalChart-Dq6d53PN.js";import"./CartesianAxis-Bbz9fwX8.js";import"./tags-1ets24TJ.js";import"./Layer-Difq_HEb.js";import"./Text-D-G6hgQz.js";import"./ZIndexLayer-Cwjfm-Td.js";import"./Label-D8OibOcd.js";import"./types-BYFbzAZG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BS9bzdh4.js";import"./symbol-EfeLkonW.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-DcZvGdzc.js";import"./Curve-DScvHuZL.js";import"./step-B1vmTUNL.js";import"./useAnimationId-Cq4k_kMn.js";import"./dataEntryStyles-C8QHsINv.js";import"./ActivePoints-CvMZP7yA.js";import"./Dot-C1VocsLl.js";import"./activeStyles-8d7Ue8H5.js";import"./ErrorBarContext-T0cux4L6.js";import"./SetGraphicalItem-C7p1M_XZ.js";import"./ActiveShapeUtils-DRO_6WAC.js";import"./useEffectiveDataKey-LFTnL6XV.js";import"./Cross-BzhJSRrU.js";import"./Rectangle-CYa66x9u.js";import"./util-Dxo8gN5i.js";import"./Sector-BV33IzMv.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
