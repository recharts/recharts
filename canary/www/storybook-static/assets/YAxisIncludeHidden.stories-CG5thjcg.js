import{r as f,R as e}from"./iframe-C6rtdvrr.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DuQ0HEAf.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CAtbq6kZ.js";import{C as k}from"./ComposedChart-BOAKUJpE.js";import{X as K}from"./XAxis-DQIG-gZJ.js";import{L as v}from"./Legend-Bf6Dzoac.js";import{B as a}from"./Bar-B4xDRjHG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_TYd-U8.js";import"./get-DkFe6FfX.js";import"./Label-D8OibOcd.js";import"./Text-D-G6hgQz.js";import"./ZIndexLayer-Cwjfm-Td.js";import"./index-C-3Q-qhz.js";import"./index-DRIVojrj.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_YbKHbOK.js";import"./redux-toolkit.esm-BJJWI0fs.js";import"./axisSelectors-C__LBaES.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bbz9fwX8.js";import"./tags-1ets24TJ.js";import"./Layer-Difq_HEb.js";import"./types-BYFbzAZG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C4i5u1o2.js";import"./index-MNt2Kaw9.js";import"./index-BpDtn1Ab.js";import"./RechartsWrapper-C6iFmszv.js";import"./index-DX7c2QvY.js";import"./fillDefinitions-D9Y3d7U0.js";import"./CartesianChart-BGXm9iJ5.js";import"./chartDataContext-Cy2bhdzf.js";import"./CategoricalChart-Dq6d53PN.js";import"./Symbols-BS9bzdh4.js";import"./symbol-EfeLkonW.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C8QHsINv.js";import"./Rectangle-CYa66x9u.js";import"./useAnimationId-Cq4k_kMn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRO_6WAC.js";import"./tooltipContext-CkfxN4hu.js";import"./ErrorBarContext-T0cux4L6.js";import"./activeStyles-8d7Ue8H5.js";import"./SetGraphicalItem-C7p1M_XZ.js";import"./getZIndexFromUnknown-D9CNIkgr.js";import"./useEffectiveDataKey-LFTnL6XV.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
