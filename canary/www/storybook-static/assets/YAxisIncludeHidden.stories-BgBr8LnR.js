import{r as f,R as e}from"./iframe-BV3uPq3Z.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-4L4OejKu.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DOGfxn9T.js";import{C as k}from"./ComposedChart-D6pAJoYh.js";import{X as K}from"./XAxis-LupphGzb.js";import{L as v}from"./Legend-CtQVFPxh.js";import{B as a}from"./Bar-BZ1xTBn2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-1RM_cW0V.js";import"./get-cmkoey9f.js";import"./Label-Bcq65vzu.js";import"./Text-CYeMfyDS.js";import"./ZIndexLayer-D6SPdl2O.js";import"./index-Ch6ycLiO.js";import"./index-fewoIw0k.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DCU15e9B.js";import"./redux-toolkit.esm-NLEvpZ5x.js";import"./axisSelectors-BlaCygCG.js";import"./diverging-BrHYtsGv.js";import"./CartesianAxis-BfZbT-m9.js";import"./Layer-v8FGsGER.js";import"./types-NsiM-6Or.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DPJscTdZ.js";import"./index-D6OiTUF4.js";import"./index-BR_xgLs4.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DdufEpzM.js";import"./index-q-WPP4U6.js";import"./fillDefinitions-DM11dGE_.js";import"./CartesianChart-DvW27bXR.js";import"./chartDataContext-DwguIrad.js";import"./CategoricalChart-BF4nUuRe.js";import"./Symbols-3xEX52FK.js";import"./symbol-DDfQQwEI.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BsJggR4O.js";import"./uniqBy-scdDexh5.js";import"./iteratee-DVFN373N.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-BqnDYU2f.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BWr6kj36.js";import"./useAnimationId-fyBAxvoZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-rQVSMS5d.js";import"./tooltipContext-Dpl6JNLn.js";import"./ErrorBarContext-CooD7JqB.js";import"./activeStyles-BvqS5Nop.js";import"./SetGraphicalItem-brin6YPv.js";import"./getZIndexFromUnknown-xIsmJGX8.js";import"./useEffectiveDataKey-CL8f3Iug.js";import"./useZoomAwareAnimation-BWn6OreW.js";import"./omit-DVpXBQVg.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
