import{r as f,R as e}from"./iframe-CmRgD399.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DwKs3EIb.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B73vcrtS.js";import{C as k}from"./ComposedChart-DLMcvBUm.js";import{X as K}from"./XAxis-CUkCn6uc.js";import{L as v}from"./Legend-CmUd5jxc.js";import{B as a}from"./Bar-Byp87CJu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ct4ZhpZg.js";import"./get-CjriyByo.js";import"./Label-C47qwOUR.js";import"./Text-DPcL0PwZ.js";import"./ZIndexLayer-CcRFu1CL.js";import"./index-CFiqg9VJ.js";import"./index-COoev-mg.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DUkB9GQe.js";import"./redux-toolkit.esm-cD3C730f.js";import"./axisSelectors-CVBh2ZmV.js";import"./diverging-De9mOPKj.js";import"./CartesianAxis-DVV5YGNZ.js";import"./Layer-Chg0BFk_.js";import"./types-DIYavr-a.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C3u-RNM3.js";import"./index-zr-0PG8C.js";import"./index-N8UVGYoE.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-WdjS1FFC.js";import"./index-LCIhVhqK.js";import"./fillDefinitions-WuGUMZHg.js";import"./CartesianChart-BAfIxIM3.js";import"./chartDataContext-6ETsal6o.js";import"./CategoricalChart-D8bq8NZe.js";import"./Symbols-BogCKT-f.js";import"./symbol-CceCFxYL.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bwps61Y2.js";import"./uniqBy-C11OQ2Ve.js";import"./iteratee-CpQpX6CF.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-KMBfCxyP.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CrLFPJJa.js";import"./useAnimationId-8c3c4Ew8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BwA1f0yg.js";import"./tooltipContext-DjHyx-qa.js";import"./ErrorBarContext-B9eXcttM.js";import"./activeStyles-DILV6qON.js";import"./SetGraphicalItem-CqXo-M5K.js";import"./getZIndexFromUnknown-Cxk09_ib.js";import"./useEffectiveDataKey-CCx2eMth.js";import"./omit-D5trflHk.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
