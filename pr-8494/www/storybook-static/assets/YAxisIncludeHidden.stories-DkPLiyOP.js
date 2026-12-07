import{r as f,R as e}from"./iframe-BBMn1sxJ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-B1wcDhKs.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BsYm3ca8.js";import{C as k}from"./ComposedChart-CI6aQ44V.js";import{X as K}from"./XAxis-nr-TMtuL.js";import{L as v}from"./Legend-B10enBu5.js";import{B as a}from"./Bar-DOdBfZgW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1RmXFzF.js";import"./get-cmkoey9f.js";import"./Label-kOCJotbI.js";import"./Text-Cz9n4Zt4.js";import"./ZIndexLayer-CxD8YhiQ.js";import"./index-DCXpTumE.js";import"./index-CmARLYLX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BZAPUgQG.js";import"./redux-toolkit.esm-CazJxYIw.js";import"./axisSelectors-DK-i1GTJ.js";import"./diverging-B2-3Q3Bt.js";import"./CartesianAxis-7dXThshP.js";import"./Layer-Bky8oXn0.js";import"./types-B1lFUxwx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C9sIDMrY.js";import"./index-Cu_yUqPy.js";import"./index-BhEOFIYq.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BsZdc5Cy.js";import"./index-BqcaAYTD.js";import"./fillDefinitions-CTa9QSD1.js";import"./CartesianChart-CE8V7v6N.js";import"./chartDataContext-BEM04aSA.js";import"./CategoricalChart-bIOYmOUA.js";import"./Symbols-WtmLs2-E.js";import"./symbol-Clh_7XbM.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BFASjen-.js";import"./uniqBy-DRIwSCiT.js";import"./iteratee-mcCSx28o.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-C7d4Ga8I.js";import"./Rectangle-C9-epCBJ.js";import"./useAnimationId-DEBmBj8j.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-EKLN1X_D.js";import"./tooltipContext-BRgHFhjq.js";import"./ErrorBarContext-CiUhG46Q.js";import"./activeStyles-CkmBcNQE.js";import"./SetGraphicalItem-DiduNBlw.js";import"./getZIndexFromUnknown-DmRytxj0.js";import"./useEffectiveDataKey-C1Ryc0Zq.js";import"./useZoomAwareAnimation-DmKgQHqK.js";import"./omit-cI1M9o8N.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
