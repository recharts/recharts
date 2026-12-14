import{r as f,R as e}from"./iframe-CY4Z0_RA.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DCfi-uu7.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-D2pY7E4H.js";import{C as k}from"./ComposedChart-CfKajTWX.js";import{X as K}from"./XAxis-nE41Rm65.js";import{L as v}from"./Legend-UxDo73H1.js";import{B as a}from"./Bar-Cs2U6BuM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-m--B45hE.js";import"./get-DkFe6FfX.js";import"./Label-RxhzHBvv.js";import"./Text-wKowEE15.js";import"./ZIndexLayer-D8ZHFKY5.js";import"./index-Ej4RehL6.js";import"./index-DPYC6--v.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-XDk_aKiL.js";import"./redux-toolkit.esm-C44__jzD.js";import"./axisSelectors-l3Q36Ekl.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-7L2NzYN4.js";import"./tags-1ets24TJ.js";import"./Layer-BDBljO_L.js";import"./types-D0q14qsf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CfEhw_RR.js";import"./index-DYvLCm7o.js";import"./index-DMG5AlQO.js";import"./RechartsWrapper-zR0tgIma.js";import"./index-CcMIWzN2.js";import"./fillDefinitions-D0U4cR6f.js";import"./CartesianChart-DKYMSPmI.js";import"./chartDataContext-BVaPhQzM.js";import"./CategoricalChart-DVYLVC76.js";import"./Symbols-DQmahrbq.js";import"./symbol-Dkof8Q0d.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Bk06bQ8k.js";import"./Rectangle-ClGjJJNE.js";import"./useAnimationId-BIYmaS9C.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BiaOaI_n.js";import"./tooltipContext-DXnSZTHe.js";import"./ErrorBarContext-DbONwNqj.js";import"./activeStyles-Cf1_gtoE.js";import"./SetGraphicalItem-ToXDObS1.js";import"./getZIndexFromUnknown-BhESoNMV.js";import"./useEffectiveDataKey-xMYXK2mz.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
