import{r as f,R as e}from"./iframe-CFL1Fk_k.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Uz8-gB7r.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CKDljKzV.js";import{C as k}from"./ComposedChart-DH7LKnrH.js";import{X as K}from"./XAxis-C1xkCw7X.js";import{L as v}from"./Legend-DV2kZwNd.js";import{B as a}from"./Bar-DafXzJpM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-pJMTNBpQ.js";import"./get-CjriyByo.js";import"./Label-BrSQqCox.js";import"./Text-tFf-f9ZE.js";import"./ZIndexLayer-BGFxr7P5.js";import"./index-umABQ3jW.js";import"./index-DYNevy27.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D8wCBJqu.js";import"./redux-toolkit.esm-D7zLpPx8.js";import"./axisSelectors-EXuw7N60.js";import"./diverging-G5N0c8Eh.js";import"./CartesianAxis-Brq-Yqlg.js";import"./Layer-B8X62ydZ.js";import"./types-Dm5MiaO6.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DRmGFd_F.js";import"./index-DsV4D07u.js";import"./index-D5ZgDqdF.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-hBUULpd3.js";import"./index-CkQf8W9S.js";import"./fillDefinitions-CTBzd_r0.js";import"./CartesianChart-BuNe7cZ9.js";import"./chartDataContext-DgwAglyD.js";import"./CategoricalChart-Dbzz1PT7.js";import"./Symbols-D-dFz4bt.js";import"./symbol-Dl68kvaC.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dw8EAe8f.js";import"./uniqBy-CiL90nVr.js";import"./iteratee-g6FGlWKN.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Dx0Jw4_O.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Cjl3szvk.js";import"./useAnimationId-C0oYzXNE.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-FNrt3Wim.js";import"./tooltipContext-DYA7aefp.js";import"./ErrorBarContext-D28u5R7_.js";import"./activeStyles-BFjvthGj.js";import"./SetGraphicalItem-DeWBjRiH.js";import"./getZIndexFromUnknown-DGgFIiBI.js";import"./useEffectiveDataKey-CGEhBy_z.js";import"./omit-DjcvTS6C.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
