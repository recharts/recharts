import{r as f,R as e}from"./iframe-C4D6umSF.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Bl_AS_p_.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Dpj3K3HG.js";import{C as k}from"./ComposedChart-BBSBY0Pu.js";import{X as K}from"./XAxis-MPWl1vSQ.js";import{L as v}from"./Legend-Df8GdIHF.js";import{B as a}from"./Bar-BMAwkkLT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-cIEmhIQb.js";import"./get-DkFe6FfX.js";import"./Label-B1xJ3MOM.js";import"./Text-nm5T_-yg.js";import"./ZIndexLayer-i9bkRWfC.js";import"./index-CYoiTywk.js";import"./index-C7EuyErn.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_sGPMHw3.js";import"./redux-toolkit.esm-CqWKusGE.js";import"./axisSelectors-Bam__OHV.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BXLBBvab.js";import"./tags-1ets24TJ.js";import"./Layer-ByaqoHUO.js";import"./types-CuJ7im-L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CSnBOxk2.js";import"./index-DvJhDwDo.js";import"./index-UDZfCN6h.js";import"./RechartsWrapper-B1obIGPp.js";import"./index-B9uxeUv0.js";import"./fillDefinitions-WqcpO2TD.js";import"./CartesianChart-Cksh85bV.js";import"./chartDataContext-CcnnyqKA.js";import"./CategoricalChart-DpcllboN.js";import"./Symbols-CfKfHV_f.js";import"./symbol-BWlGUZZ5.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-YJ6Zm2kX.js";import"./Rectangle-Vdf1HexM.js";import"./useAnimationId-ldqBvHFm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bc6lPwbf.js";import"./tooltipContext-BBDTPibe.js";import"./ErrorBarContext-DRq3ujak.js";import"./activeStyles-XiuUxhqZ.js";import"./SetGraphicalItem-BRkUZ6Tq.js";import"./getZIndexFromUnknown--f6u5DUO.js";import"./useEffectiveDataKey-4x01fZIe.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
