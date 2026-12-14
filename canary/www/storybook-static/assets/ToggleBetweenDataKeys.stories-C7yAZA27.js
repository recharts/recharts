import{r as p,R as t}from"./iframe-DxueFOGf.js";import{L as m}from"./LineChart-Bv6Zg9Yw.js";import{R as s}from"./zIndexSlice-Cc4PJ5PC.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C-r7hM1H.js";import{X as d}from"./XAxis-BeYUpTIk.js";import{Y as y}from"./YAxis-CynHH8rn.js";import{L as u}from"./Legend-E5hJPeHf.js";import{L as h}from"./Line-Dli0rYqW.js";import{T as g}from"./Tooltip-DbY4Ndca.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C0AqXh33.js";import"./resolveDefaultProps-dGTS_NM8.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BfqgbZix.js";import"./redux-toolkit.esm-B3vjW9_r.js";import"./index-BhOW4VvA.js";import"./index-DwtifDJV.js";import"./polarAxisSelectors-D4n0Qded.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-dDUsBNMm.js";import"./index-CwVGQ3OD.js";import"./renderedTicksSlice-Buzp1Ywv.js";import"./index-Zwpjsjb3.js";import"./fillDefinitions-qX0j1OWM.js";import"./CartesianChart-DB7WY-Tf.js";import"./chartDataContext-w8EGld68.js";import"./CategoricalChart-M7bVg0ey.js";import"./CartesianAxis-DG5AnAAx.js";import"./tags-1ets24TJ.js";import"./Layer-BMeBsdHd.js";import"./Text-CuCkdQbw.js";import"./ZIndexLayer-E_NshR2F.js";import"./Label-Cur1ZNyz.js";import"./types-8zdsZkSA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D_-_WP7E.js";import"./symbol-C9C84BGk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Cc2OFww3.js";import"./Curve-BZoMxkIa.js";import"./step-CnV8SYzy.js";import"./useAnimationId-DS28wYtT.js";import"./dataEntryStyles-BwQmeYJb.js";import"./ActivePoints-DU8neU_-.js";import"./Dot-Dk2xv7zP.js";import"./activeStyles-C-rP0oA5.js";import"./ErrorBarContext-08N6Cu9c.js";import"./SetGraphicalItem-CZLa_QK8.js";import"./ActiveShapeUtils-817KIXNs.js";import"./useEffectiveDataKey-UoSNt5Vy.js";import"./Cross-DhCnMvhR.js";import"./Rectangle-DkR7bwQl.js";import"./util-Dxo8gN5i.js";import"./Sector-D4xpD5lz.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
