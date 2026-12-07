import{r as f,R as e}from"./iframe-BYUfLjyj.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CtaOS6vh.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DHUcW_0z.js";import{C as k}from"./ComposedChart-aOT2h0kh.js";import{X as K}from"./XAxis-DdsgX-yN.js";import{L as v}from"./Legend-Fax4Y27d.js";import{B as a}from"./Bar-QBgPzdhp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLpVehjd.js";import"./get-cmkoey9f.js";import"./Label-NNVlpoJR.js";import"./Text-CSeuahba.js";import"./ZIndexLayer-CvItCfrE.js";import"./index-BkCJFHPz.js";import"./index-C-yXQy62.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C4OGkbm_.js";import"./redux-toolkit.esm-CTW9FCWn.js";import"./axisSelectors-DdUPMYju.js";import"./diverging-BJIVmE5T.js";import"./CartesianAxis-D9iC_vBI.js";import"./Layer-BPXormFX.js";import"./types-h3-36z1l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CsQ0kVd-.js";import"./index-LpMmYhHB.js";import"./index-rV_ke-HA.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-z_y-i9Pw.js";import"./index-BI3cGBnK.js";import"./fillDefinitions-B_honxpH.js";import"./CartesianChart-DTytTUQb.js";import"./chartDataContext-iBSGJXlN.js";import"./CategoricalChart-BljC2ufw.js";import"./Symbols-AtdqkDXX.js";import"./symbol-BXoSTjhG.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CBNXSx_Q.js";import"./uniqBy-C37Ll_6r.js";import"./iteratee-DRqNqpl1.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-Drv34zzT.js";import"./Rectangle-XU2ToEtv.js";import"./useAnimationId-D2UAMXXJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-76HuZeFc.js";import"./tooltipContext-D7kEUKIz.js";import"./ErrorBarContext-B_Jlz-d2.js";import"./activeStyles-D9OlQ61l.js";import"./SetGraphicalItem-DjtqkGQ0.js";import"./getZIndexFromUnknown-gC5h0ZD_.js";import"./useEffectiveDataKey-BF4Mp5PQ.js";import"./useZoomAwareAnimation-BvzuNGgF.js";import"./omit-DmlsRcAO.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
