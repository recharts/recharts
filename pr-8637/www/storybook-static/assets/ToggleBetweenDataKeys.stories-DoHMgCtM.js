import{r as p,R as t}from"./iframe-By8qh7SO.js";import{L as m}from"./LineChart-DjEv_mIi.js";import{R as s}from"./zIndexSlice-DYvehdKD.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-citnZ2BZ.js";import{X as d}from"./XAxis-DZAssLIi.js";import{Y as y}from"./YAxis-DxBcd82g.js";import{L as u}from"./Legend-BSfd83ER.js";import{L as h}from"./Line-BKRhNG7B.js";import{T as g}from"./Tooltip-BFnQybWk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-8JRUcZyg.js";import"./resolveDefaultProps-D-r7glpV.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CLyUm9e_.js";import"./redux-toolkit.esm-DS5_RH6Z.js";import"./index-ClituBb1.js";import"./index-CDaF1yq8.js";import"./polarAxisSelectors-BRNAWC_f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-u_bsmvqB.js";import"./index-BfRBpH0q.js";import"./renderedTicksSlice-C273z-X2.js";import"./index-DZnZyv4Y.js";import"./fillDefinitions-CiWN9NlX.js";import"./CartesianChart-CglVpfIB.js";import"./chartDataContext-krev5TFL.js";import"./CategoricalChart-D2js4yPE.js";import"./CartesianAxis-C6uXpSOO.js";import"./tags-1ets24TJ.js";import"./Layer-UZpy6dgC.js";import"./Text-D4HAjz3F.js";import"./ZIndexLayer-D6r_EaQ4.js";import"./Label-D57gUSEZ.js";import"./types-Bht9R2B7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Xee4xetd.js";import"./symbol-DaUgGUZM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-Duh4fGTO.js";import"./dataEntryStyles-C2Od05qo.js";import"./Curve-CcnOEgUr.js";import"./step-7DsiQhcv.js";import"./useAnimationId-Did7KwJ3.js";import"./ActivePoints-CTsNPQMA.js";import"./Dot--Looyrtl.js";import"./activeStyles-Co4xid9S.js";import"./ErrorBarContext-Cg0GPlln.js";import"./SetGraphicalItem-D9iXrNQj.js";import"./ActiveShapeUtils-BzamCSKz.js";import"./useEffectiveDataKey-BD_ET-sv.js";import"./Cross-CTE3iLjF.js";import"./Rectangle-5i3H5D3l.js";import"./util-Dxo8gN5i.js";import"./Sector-CvX1W39z.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
