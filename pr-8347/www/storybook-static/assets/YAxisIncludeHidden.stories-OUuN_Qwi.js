import{r as f,R as e}from"./iframe-J-4ClwUK.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-pz4IXaY3.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CwQiaR1h.js";import{C as k}from"./ComposedChart-C14mJkwv.js";import{X as K}from"./XAxis-B7bGP9Fi.js";import{L as v}from"./Legend-DmtuN4r9.js";import{B as a}from"./Bar-DVj_WErt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BHoOmbHV.js";import"./get-CjriyByo.js";import"./Label-CUC5p2EF.js";import"./Text-DFqO7OcH.js";import"./ZIndexLayer-BV1Nibj0.js";import"./index-CbKDgKtz.js";import"./index-BFuodRwZ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BRhxoweP.js";import"./redux-toolkit.esm-CiCnDurc.js";import"./axisSelectors-rqmL79Ja.js";import"./diverging-DnGYl3-d.js";import"./CartesianAxis-LS60JqxQ.js";import"./Layer-DF09xhci.js";import"./types-BKREQDDY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DYsXI6TU.js";import"./index-DMuN7CeT.js";import"./index-nZGcz6aJ.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-ClKPYD9d.js";import"./index-Mp1ixcps.js";import"./fillDefinitions-DittcQS6.js";import"./CartesianChart-BNl7-oj0.js";import"./chartDataContext-4D53O55z.js";import"./CategoricalChart-Beg5OUx2.js";import"./Symbols-D-RXn51K.js";import"./symbol-DSD_Ky-L.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DB9qf7jq.js";import"./uniqBy-BL73bwSZ.js";import"./iteratee-BMVN8-xH.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-COt1_hxB.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DNYoX_AW.js";import"./useAnimationId-tnbpkSUI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-u4IpRhOO.js";import"./tooltipContext-D0g3AXTG.js";import"./ErrorBarContext-DUdysckz.js";import"./activeStyles-Blu-GUwl.js";import"./SetGraphicalItem-BqTmdPxr.js";import"./getZIndexFromUnknown-D_Stslgp.js";import"./useEffectiveDataKey-4cKohzl0.js";import"./omit-Bk9GtW5y.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
