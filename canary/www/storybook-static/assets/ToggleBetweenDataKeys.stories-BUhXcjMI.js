import{r as p,R as t}from"./iframe-_oN8qlaB.js";import{L as m}from"./LineChart-CjEUyDVE.js";import{R as s}from"./zIndexSlice-LAgLZdiR.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-pzVhcQE_.js";import{X as d}from"./XAxis-ChzXB6tm.js";import{Y as y}from"./YAxis-CpMl2luH.js";import{L as u}from"./Legend-B3Hxwa6g.js";import{L as h}from"./Line-7IC-1-RK.js";import{T as g}from"./Tooltip-tH_D71fW.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DT2oHoSx.js";import"./resolveDefaultProps-DocPyE7Q.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CLEpDDXY.js";import"./redux-toolkit.esm-CwZe3eP1.js";import"./index-b23Wh1EV.js";import"./index-0gpxMmIP.js";import"./polarAxisSelectors-BPAvvJzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cr7xkzwZ.js";import"./index-CW_ENX0d.js";import"./renderedTicksSlice-B3Zxu1sT.js";import"./index-BVSr5jNx.js";import"./fillDefinitions-DkeiImhb.js";import"./CartesianChart-CJOENLQc.js";import"./chartDataContext-HwIfxLnI.js";import"./CategoricalChart-BT2t0eFf.js";import"./CartesianAxis-DyB1Prdt.js";import"./tags-1ets24TJ.js";import"./Layer-CIBOJv0k.js";import"./Text-CakVWRzC.js";import"./ZIndexLayer-CY1z7_7O.js";import"./Label-BVTTU7QA.js";import"./types-DFuaj5TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Bvjy6RRl.js";import"./symbol-JpOCX-wa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-CeDcLJgh.js";import"./dataEntryStyles-DgLzIJCz.js";import"./Curve-BhaN-skt.js";import"./step-DH6x52OP.js";import"./useAnimationId-DjQ-Y_M9.js";import"./ActivePoints-BIYLXNHh.js";import"./Dot-BPdSwiz_.js";import"./activeStyles-BSYtPPK3.js";import"./ErrorBarContext-KHQ1W4ZS.js";import"./SetGraphicalItem-CGbnwWOp.js";import"./ActiveShapeUtils-DarHKRA6.js";import"./useEffectiveDataKey-G-UwKv1Q.js";import"./Cross-DcmRXdab.js";import"./Rectangle-D2Pq2-2S.js";import"./util-Dxo8gN5i.js";import"./Sector-B0lS38Il.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
