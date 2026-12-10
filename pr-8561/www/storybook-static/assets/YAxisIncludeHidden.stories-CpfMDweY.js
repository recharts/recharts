import{r as f,R as e}from"./iframe-CPhXR0mw.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BeN_sqzA.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-rrmPFue3.js";import{C as k}from"./ComposedChart-DN4blQWO.js";import{X as K}from"./XAxis-Cn8-lIES.js";import{L as v}from"./Legend-BiwxmGFz.js";import{B as a}from"./Bar-Bfpbrfx4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-PtR2TwBj.js";import"./get-DkFe6FfX.js";import"./Label-4sZexEiB.js";import"./Text-CQw9mgoQ.js";import"./ZIndexLayer-D12AcUij.js";import"./index-Bfd3CYZq.js";import"./index-C_K0GKZD.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CavfQdJa.js";import"./redux-toolkit.esm-Ds-cwI2_.js";import"./axisSelectors-Cvxg0ey0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-ool21JhF.js";import"./tags-1ets24TJ.js";import"./Layer-DSLJUWEE.js";import"./types-XeRmsAYa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BM9HVwKV.js";import"./index-w2yrw1Ni.js";import"./index-DcJjDuiQ.js";import"./RechartsWrapper-3IxUmF7R.js";import"./index-BgS-8WLm.js";import"./fillDefinitions-BhEi-l0F.js";import"./CartesianChart-fpdFf-E-.js";import"./chartDataContext-DYZpCZlP.js";import"./CategoricalChart-BeNh1c6R.js";import"./Symbols-BUvSzFEp.js";import"./symbol-IJEQXDdy.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cb6H9GxL.js";import"./Rectangle-CSdO3aBx.js";import"./useAnimationId-DyCjx2O9.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-wRoVsyBH.js";import"./tooltipContext-4s5BSHpj.js";import"./ErrorBarContext-hB8hoZ_h.js";import"./activeStyles-Beq8xxyD.js";import"./SetGraphicalItem-BHdQiHmu.js";import"./getZIndexFromUnknown-Cgc9UmQX.js";import"./useEffectiveDataKey-Dghn6CIU.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
