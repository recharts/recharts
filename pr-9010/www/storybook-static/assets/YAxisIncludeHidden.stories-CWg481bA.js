import{r as f,R as e}from"./iframe-CSijFwV3.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-7JbDs8sP.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dw-7aQJV.js";import{C as k}from"./ComposedChart-BZ0ASlf2.js";import{X as K}from"./XAxis-CHM91RyJ.js";import{L as v}from"./Legend-BSzi-GHF.js";import{B as a}from"./Bar-k9ieqqiH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-tis3psYp.js";import"./get-DkFe6FfX.js";import"./Label-JYxfgNKl.js";import"./Text-Aekqp0QS.js";import"./ZIndexLayer-BPGJn1pO.js";import"./index-BhyJh3s1.js";import"./index-Dbs69KU0.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BDfKbzUs.js";import"./redux-toolkit.esm-Du81hOmP.js";import"./zoomAnimationRegistry-DPNbWwa9.js";import"./renderedTicksSlice-CIXDMRBi.js";import"./index-AkOdXOtE.js";import"./index-B-1k-TXL.js";import"./axisSelectors-3wJu5_mf.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bh1sABIM.js";import"./tags-1ets24TJ.js";import"./Layer-CVCk8XjY.js";import"./types-RsWW5nZc.js";import"./getTicks-BD3evxjE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-nejAiWbv.js";import"./index-CBV8dz36.js";import"./fillDefinitions-C4k5lcg5.js";import"./CartesianChart-Cy8AIt4g.js";import"./chartDataContext-Bp2CTJcs.js";import"./CategoricalChart-nnDLH4mW.js";import"./Symbols-mNbbYfQx.js";import"./symbol-D7FSjnae.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-IuV3p9JX.js";import"./Rectangle-Bn5ttyn-.js";import"./useAnimationId-DpeMZ_G-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dqvagd2a.js";import"./tooltipContext-Bjwbqmxn.js";import"./ErrorBarContext-DTzss2qQ.js";import"./activeRowSelectors-CUVY0YUc.js";import"./activeStyles-DQncVUeJ.js";import"./SetGraphicalItem-DzEyt2KM.js";import"./getZIndexFromUnknown-B11JUXh_.js";import"./useEffectiveDataKey-CX-CEsuD.js";import"./combineBarPosition-CoynLmB0.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
