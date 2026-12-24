import{r as f,R as e}from"./iframe-CwsNxmqp.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-DhwDMNAF.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bet5-533.js";import{C as k}from"./ComposedChart-DiqMLOvv.js";import{X as K}from"./XAxis-kKshXMy2.js";import{L as v}from"./Legend-B4b-8Ey9.js";import{B as a}from"./Bar-DdkQuqR3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BEGYkCFm.js";import"./get-DkFe6FfX.js";import"./Label-DMOA6Iyl.js";import"./Text-DGU9orW5.js";import"./ZIndexLayer-Dy_CANhi.js";import"./index-CW9TbRYx.js";import"./index-DCwtMkIS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D_4dMlMn.js";import"./redux-toolkit.esm-CSX9O_lf.js";import"./axisSelectors-Bu-3ZX6A.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Do7B4yow.js";import"./tags-1ets24TJ.js";import"./Layer-Bg0vYxu6.js";import"./types-D6UJqyje.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D9foTX8b.js";import"./index-DUGRH3z5.js";import"./index-DnvgSXjb.js";import"./RechartsWrapper-DJ0P2tTj.js";import"./index-CCwEp19N.js";import"./fillDefinitions-BdDgrdoh.js";import"./CartesianChart-CUWXOcvB.js";import"./chartDataContext-qPuo3vAH.js";import"./CategoricalChart-BXXl57wF.js";import"./Symbols-CqTf_PmT.js";import"./symbol-XPWVkGlk.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-z69TdEBw.js";import"./Rectangle-Ocv3yJmM.js";import"./useAnimationId-B4HEqzid.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Rw7S46wD.js";import"./tooltipContext-B-u05z0A.js";import"./ErrorBarContext-CXxAPTUO.js";import"./activeStyles-C1bgIfGu.js";import"./SetGraphicalItem-DaKZDFzT.js";import"./getZIndexFromUnknown-f2bJ7-vf.js";import"./useEffectiveDataKey-D4zvs68Z.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
