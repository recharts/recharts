import{r as f,R as e}from"./iframe-BHLxsErv.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-D-hbpE9o.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DuDl7J_K.js";import{C as k}from"./ComposedChart-Bf1UyQri.js";import{X as K}from"./XAxis-DEjSL58n.js";import{L as v}from"./Legend-PRmJVkMM.js";import{B as a}from"./Bar-BKZhpdep.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9_D9oSG.js";import"./get-DkFe6FfX.js";import"./Label-B_JJDc6x.js";import"./Text-uakaZCNy.js";import"./ZIndexLayer-R7LIoUs5.js";import"./index-BjsgDy_G.js";import"./index-D7JqYC0Q.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BVg74C6H.js";import"./redux-toolkit.esm-CtwsjVi9.js";import"./zoomAnimationRegistry-eQsvJYuJ.js";import"./renderedTicksSlice-BW21iHxV.js";import"./index-C---9BIn.js";import"./index-BdlNd7s7.js";import"./axisSelectors-C11jLlUn.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-D8nBq3x0.js";import"./tags-1ets24TJ.js";import"./Layer-hnLUSUm6.js";import"./types-CkIphJwW.js";import"./getTicks-D_KEvp6M.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DCysvE-S.js";import"./index-BOQmqhVE.js";import"./fillDefinitions-DN6vvyj6.js";import"./CartesianChart-Dy49GS_Z.js";import"./chartDataContext-CwSwdA2l.js";import"./CategoricalChart-rpCNmgFu.js";import"./Symbols-DvZe4G0d.js";import"./symbol-DNw_H4SP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-sfY_t1NW.js";import"./Rectangle-KHE_tjWQ.js";import"./useAnimationId-aE4OO7Af.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CaHnkh7P.js";import"./tooltipContext-VA6aVkwh.js";import"./ErrorBarContext-C-RldK80.js";import"./activeRowSelectors-4IyBIg4D.js";import"./activeStyles-KUjTZ6J0.js";import"./SetGraphicalItem-Ct-_mR2V.js";import"./getZIndexFromUnknown-BzZniv31.js";import"./useEffectiveDataKey-6EC-OI0a.js";import"./combineBarPosition-DFPnuR2m.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
