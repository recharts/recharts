import{r as f,R as e}from"./iframe-D0D_iXrS.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DjzYNgPU.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-SMQN55OD.js";import{C as k}from"./ComposedChart-CjbgAr5q.js";import{X as K}from"./XAxis-ByxqVNCr.js";import{L as v}from"./Legend-BAcVnioN.js";import{B as a}from"./Bar-37IjB6oD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CKlO2VEc.js";import"./get-DkFe6FfX.js";import"./Label-B1jlxjMn.js";import"./Text-BVbEtUWW.js";import"./ZIndexLayer-BPFqDWvH.js";import"./index-DqRTOHdo.js";import"./index-GSxUjyjS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BcoSgbmX.js";import"./redux-toolkit.esm-3ToEqKFE.js";import"./axisSelectors-D5XIpYut.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BwfaX4x2.js";import"./tags-1ets24TJ.js";import"./Layer-BxmFr4ho.js";import"./types-DrDA_eMh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-zUQq7F1x.js";import"./index-Dw1_4_cG.js";import"./index-Ru83-_Ir.js";import"./RechartsWrapper-C9zTm-SW.js";import"./index-eR-k7jvF.js";import"./fillDefinitions-9B_sE2Tn.js";import"./CartesianChart-Bg4L0j1Z.js";import"./chartDataContext-Cl2_KnRN.js";import"./CategoricalChart-BU6bKDC9.js";import"./Symbols-T_21Eg6I.js";import"./symbol-DaN6_Eu0.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DFMJTKMj.js";import"./Rectangle-8VO-pwXY.js";import"./useAnimationId-BMtuM1n8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dr098AZ2.js";import"./tooltipContext-b4tLBFct.js";import"./ErrorBarContext-Bu4s1o1F.js";import"./activeStyles-wGF8E_aH.js";import"./SetGraphicalItem-CRCrbdmo.js";import"./getZIndexFromUnknown-WI2J6VHw.js";import"./useEffectiveDataKey-2w_7o8wM.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
