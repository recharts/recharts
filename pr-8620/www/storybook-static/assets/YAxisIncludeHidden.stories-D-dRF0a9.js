import{r as f,R as e}from"./iframe-finb0C64.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BIThgNZf.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-g17G9gGT.js";import{C as k}from"./ComposedChart-B5pe5yu5.js";import{X as K}from"./XAxis-DronaaAE.js";import{L as v}from"./Legend-CGByIcmn.js";import{B as a}from"./Bar-CDrrDZO_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFgp_Nap.js";import"./get-DkFe6FfX.js";import"./Label-S0esl-eT.js";import"./Text-JtqocICX.js";import"./ZIndexLayer-TM1Moemm.js";import"./index-D_0tqc6R.js";import"./index-C2BLdOdB.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJ1aCWbG.js";import"./redux-toolkit.esm-DoRbuGj5.js";import"./axisSelectors-BVdAUqxt.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CGTJccLL.js";import"./tags-1ets24TJ.js";import"./Layer-BuLtd0us.js";import"./types-WBVlN097.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DVFbmNT3.js";import"./index-Brh72gNC.js";import"./index-BFzfPe1c.js";import"./RechartsWrapper-D-QAm0pR.js";import"./index-CaorkVnr.js";import"./fillDefinitions-oC3mF3oC.js";import"./CartesianChart-BrbHf0mO.js";import"./chartDataContext-CHaCW8cf.js";import"./CategoricalChart-CjY97ClO.js";import"./Symbols-BDogStaO.js";import"./symbol-cr8gOnPa.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-i3SYKKd5.js";import"./Rectangle-DITyQuEe.js";import"./useAnimationId-C6voHSk8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dck-5eub.js";import"./tooltipContext-ADqVqmv4.js";import"./ErrorBarContext-D2s14gXi.js";import"./activeStyles-6mZIiDES.js";import"./SetGraphicalItem-Cvt9OnVn.js";import"./getZIndexFromUnknown-BgTz1aPG.js";import"./useEffectiveDataKey-BwK33_6N.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
