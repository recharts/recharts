import{r as f,R as e}from"./iframe-DJbhjPvq.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Cw9xebq3.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CFrAguTh.js";import{C as k}from"./ComposedChart-CEAglfPK.js";import{X as K}from"./XAxis-CxRo1I_2.js";import{L as v}from"./Legend-Db1RCtSS.js";import{B as a}from"./Bar-B7l4k2nz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcZ_95qM.js";import"./get-DkFe6FfX.js";import"./Label-DEqc5ZgL.js";import"./Text-Gf2dcKTK.js";import"./ZIndexLayer-0mnm_idR.js";import"./index-DgBQ0NU4.js";import"./index-D5Sk5MgU.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-By60vb6z.js";import"./redux-toolkit.esm-DUNsbCnr.js";import"./zoomAnimationRegistry-BcWHfz9H.js";import"./renderedTicksSlice-C_au7PX5.js";import"./index-CKNFr0BT.js";import"./index-BT3NaH8h.js";import"./axisSelectors-OQZrqNTN.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-B3nENN_s.js";import"./tags-1ets24TJ.js";import"./Layer-DAZ7KzAZ.js";import"./types-beW9__6A.js";import"./getTicks-Cl0ZJQZo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-D1x_j8ZY.js";import"./index-DJtEKyra.js";import"./fillDefinitions-mQtGZLpx.js";import"./CartesianChart-Cb5HN5F4.js";import"./chartDataContext-KTjdwb23.js";import"./CategoricalChart-Bs2cAgtr.js";import"./Symbols-r4t_PFjo.js";import"./symbol-DglkOnBc.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BQkbalEF.js";import"./Rectangle-DptOoUtR.js";import"./useAnimationId-uaNdQCag.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D2ND4Wq8.js";import"./tooltipContext-Drn64Qw2.js";import"./ErrorBarContext-CaWe7WO7.js";import"./activeRowSelectors-7FrH5-cB.js";import"./activeStyles-BtohoqKr.js";import"./SetGraphicalItem-DRQgmBm7.js";import"./getZIndexFromUnknown-CS4kXmtL.js";import"./useEffectiveDataKey-CMJJ0yUW.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
