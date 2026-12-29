import{r as f,R as e}from"./iframe-DKHvUdoo.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BGfcY9b6.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dqc8ejOg.js";import{C as k}from"./ComposedChart-CzLjwplh.js";import{X as K}from"./XAxis-s4tpgkls.js";import{L as v}from"./Legend-Civ3-gMR.js";import{B as a}from"./Bar-BmkGZutz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8A4RDoi.js";import"./get-DkFe6FfX.js";import"./Label-VuGrtqZg.js";import"./Text-C4u3QOcr.js";import"./ZIndexLayer-BFlquoP7.js";import"./index-DjMRhHSR.js";import"./index-Ct3VeI2H.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-D_gjDqDo.js";import"./redux-toolkit.esm-BN5qzxzM.js";import"./zoomAnimationRegistry-Cl01_Agu.js";import"./renderedTicksSlice-68GQ9tSi.js";import"./index-CwuQLx6h.js";import"./index-04Yn_JrK.js";import"./axisSelectors-n76b2JY1.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-UE_degwi.js";import"./tags-1ets24TJ.js";import"./Layer-9DOU7S1-.js";import"./types-DXlEpXQg.js";import"./getTicks-qUU0jrDV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CtcNwQtM.js";import"./index--YR6MJbv.js";import"./fillDefinitions-BEh7Z2kv.js";import"./CartesianChart-dqrmwCbb.js";import"./chartDataContext-VyTg330r.js";import"./CategoricalChart-CHYKyhXr.js";import"./Symbols-BVVdmBB_.js";import"./symbol-DTDPHrPA.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BpJ6m5nT.js";import"./Rectangle-AXEoGgo-.js";import"./useAnimationId-BaAuwR9k.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CUIY_ln-.js";import"./tooltipContext-CVwWfOIj.js";import"./ErrorBarContext-BWbLXZL0.js";import"./activeRowSelectors-B-3zqAZR.js";import"./activeStyles-Dk15vKRI.js";import"./SetGraphicalItem-BAY-wXNw.js";import"./getZIndexFromUnknown-BnTlTyDv.js";import"./useEffectiveDataKey-Vn8zYJlC.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
