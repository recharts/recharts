import{r as p,R as t}from"./iframe-DyFetW5w.js";import{L as m}from"./LineChart-CjW--8yU.js";import{R as s}from"./zIndexSlice-Ddc6C3q0.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CW3GtrqY.js";import{X as d}from"./XAxis-2VtJb8pP.js";import{Y as y}from"./YAxis-BU9brIbF.js";import{L as u}from"./Legend-CN0TZ7qp.js";import{L as h}from"./Line-PqTYCF-B.js";import{T as g}from"./Tooltip-DrgRi2h3.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BvSwpmqt.js";import"./resolveDefaultProps-CfRCJV1q.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B0_5qVWY.js";import"./redux-toolkit.esm-B1IpTwdU.js";import"./index-BQ3Rz-tG.js";import"./index-BvtZ_X-6.js";import"./polarAxisSelectors-BHm-uozl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cfz7Gbn2.js";import"./index-Cb8suMd7.js";import"./renderedTicksSlice-Bp82PSWx.js";import"./index-DFBoAGe5.js";import"./fillDefinitions-DE_A2Ax9.js";import"./CartesianChart-Dz_TJMaw.js";import"./chartDataContext-Cznh_SgX.js";import"./CategoricalChart-Dpx4AEX7.js";import"./CartesianAxis-BmUBhi8Y.js";import"./tags-1ets24TJ.js";import"./Layer-CPamdrbh.js";import"./Text-B6qlCO7O.js";import"./ZIndexLayer-DrJMaxo1.js";import"./Label-DLByBd9m.js";import"./types-D9nOFvk5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-C3UFJadN.js";import"./symbol-BowC6ugy.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-BjDM4I8G.js";import"./dataEntryStyles-BwPkk0U4.js";import"./Curve-D4ux9yCy.js";import"./step-CWnz5FNz.js";import"./useAnimationId-ygHi6mF3.js";import"./ActivePoints-BBBtG2oC.js";import"./Dot-DD8vlKik.js";import"./activeStyles-7VSGqtIQ.js";import"./ErrorBarContext-St-dJY5v.js";import"./SetGraphicalItem-XUjEkQZI.js";import"./ActiveShapeUtils-BYuE45s0.js";import"./useEffectiveDataKey-BINaR3Xe.js";import"./Cross-BK5EEkwD.js";import"./Rectangle-Xfkv4XB0.js";import"./util-Dxo8gN5i.js";import"./Sector-CUporAUv.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
