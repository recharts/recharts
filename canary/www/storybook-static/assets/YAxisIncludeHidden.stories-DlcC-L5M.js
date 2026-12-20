import{r as f,R as e}from"./iframe-_oN8qlaB.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CpMl2luH.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-LAgLZdiR.js";import{C as k}from"./ComposedChart-Cap1zUfG.js";import{X as K}from"./XAxis-ChzXB6tm.js";import{L as v}from"./Legend-B3Hxwa6g.js";import{B as a}from"./Bar-CHbqsVD-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DocPyE7Q.js";import"./get-DkFe6FfX.js";import"./Label-BVTTU7QA.js";import"./Text-CakVWRzC.js";import"./ZIndexLayer-CY1z7_7O.js";import"./index-b23Wh1EV.js";import"./index-0gpxMmIP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BPAvvJzR.js";import"./redux-toolkit.esm-CwZe3eP1.js";import"./axisSelectors-CLEpDDXY.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DyB1Prdt.js";import"./tags-1ets24TJ.js";import"./Layer-CIBOJv0k.js";import"./types-DFuaj5TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B3Zxu1sT.js";import"./index-Cr7xkzwZ.js";import"./index-CW_ENX0d.js";import"./RechartsWrapper-DT2oHoSx.js";import"./index-BVSr5jNx.js";import"./fillDefinitions-DkeiImhb.js";import"./CartesianChart-CJOENLQc.js";import"./chartDataContext-HwIfxLnI.js";import"./CategoricalChart-BT2t0eFf.js";import"./Symbols-Bvjy6RRl.js";import"./symbol-JpOCX-wa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DgLzIJCz.js";import"./Rectangle-D2Pq2-2S.js";import"./useAnimationId-DjQ-Y_M9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DarHKRA6.js";import"./tooltipContext-DtgSkDMw.js";import"./ErrorBarContext-KHQ1W4ZS.js";import"./activeStyles-BSYtPPK3.js";import"./SetGraphicalItem-CGbnwWOp.js";import"./getZIndexFromUnknown-Cl6IBZul.js";import"./useEffectiveDataKey-G-UwKv1Q.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
