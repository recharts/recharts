import{r as f,R as e}from"./iframe-Cg34QP0E.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ctAmHZJg.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-o_ydolPm.js";import{C as k}from"./ComposedChart-BuecERhY.js";import{X as K}from"./XAxis-Ccgo6FIq.js";import{L as v}from"./Legend-CiPD11lf.js";import{B as a}from"./Bar-DfeUNRmL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bwg6XRon.js";import"./get-DkFe6FfX.js";import"./Label-DO2iwCkN.js";import"./Text-GkNYihnA.js";import"./ZIndexLayer-E5FvF2xW.js";import"./index-D1mnp8TV.js";import"./index-DVnQ1xSC.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-4b1-bpRd.js";import"./redux-toolkit.esm-BHbfIvP9.js";import"./zoomAnimationRegistry-BvJnxsnD.js";import"./renderedTicksSlice-BCxmG1eC.js";import"./index-DQSH1iDz.js";import"./index-CyhyR6Pv.js";import"./axisSelectors-iVwHn1Tt.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-TnItK9eT.js";import"./tags-1ets24TJ.js";import"./Layer-n8unDU9o.js";import"./types-B4d3IwpX.js";import"./getTicks-Bb1yiLGX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CdiiE0Qv.js";import"./index-ZpJfzT-_.js";import"./fillDefinitions-Btl3lbHv.js";import"./CartesianChart-DGB9Bl_U.js";import"./chartDataContext-T4DOmSS7.js";import"./CategoricalChart-B9nYDAcY.js";import"./Symbols-qHc9WL4Z.js";import"./symbol-DnG24CMg.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CVwau0Ry.js";import"./Rectangle-C4iuPTZb.js";import"./useAnimationId-8qle7Olb.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CmLwPyt0.js";import"./tooltipContext-CVBAX5XC.js";import"./ErrorBarContext-CKO9845O.js";import"./activeRowSelectors-yOv6JNj5.js";import"./activeStyles-U039olu_.js";import"./SetGraphicalItem-Cfi-0I8Y.js";import"./getZIndexFromUnknown-xJItaV9N.js";import"./useEffectiveDataKey-DIoVoKNQ.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
