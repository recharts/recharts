import{r as f,R as e}from"./iframe-OjOHNDdg.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Dn6H9rXa.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dfxo36Wg.js";import{C as k}from"./ComposedChart-DmU7CYvM.js";import{X as K}from"./XAxis-_zLaSDpU.js";import{L as v}from"./Legend-BlNyugYI.js";import{B as a}from"./Bar-C6RQjJw9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-84XZ6GW1.js";import"./get-cmkoey9f.js";import"./Label-C_FM9OHe.js";import"./Text-CnglbL_E.js";import"./ZIndexLayer-CMxm8wfW.js";import"./index-C5p6eujf.js";import"./index-CoIEx2NH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DmTRxYoY.js";import"./redux-toolkit.esm-DDZTPaYE.js";import"./axisSelectors-DKTJkEvF.js";import"./diverging-BYvDOzHo.js";import"./CartesianAxis-BHIXckrz.js";import"./Layer-B41CiNVH.js";import"./types-Bw6lI5Fv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CtaBfb6T.js";import"./index-D5NzgEnj.js";import"./index-DfvG2a3C.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CLalLxnl.js";import"./index-Btalq1Y7.js";import"./fillDefinitions-BBQoItyl.js";import"./CartesianChart-CeCaCIDm.js";import"./chartDataContext-sBe6e4AX.js";import"./CategoricalChart-dao3ZN3z.js";import"./Symbols-Bf8XSI4o.js";import"./symbol-CIRyXCIe.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CuGCW8Ql.js";import"./uniqBy-BQdp0tAn.js";import"./iteratee-BQX0Fq4I.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Dlqv29lt.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-7boImCFx.js";import"./useAnimationId-DoxnEJQD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dih5sKGT.js";import"./tooltipContext-J2ZQ8pM0.js";import"./ErrorBarContext-ZIiXolko.js";import"./activeStyles-D2KQofY9.js";import"./SetGraphicalItem-5otbSzz5.js";import"./getZIndexFromUnknown-CsgPSYjZ.js";import"./useEffectiveDataKey-U0ycUmLc.js";import"./useZoomAwareAnimation-DX7wPLiR.js";import"./omit-TLDDo-Fa.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
