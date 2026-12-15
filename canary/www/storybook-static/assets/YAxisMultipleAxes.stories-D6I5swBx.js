import{R as t}from"./iframe-ClX35Nu5.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DK6anhk5.js";import{R as l}from"./zIndexSlice-CUJE7nsN.js";import{C as x}from"./ComposedChart-_8_SzoJe.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BIT5Siyv.js";import{L as a}from"./Line-C8S3qjU-.js";import{X as c}from"./XAxis-BKoI_e0d.js";import{T as g}from"./Tooltip-B8-37V4Y.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DlwifkcA.js";import"./get-DkFe6FfX.js";import"./Label-DW3k57zF.js";import"./Text-DxwfobxP.js";import"./ZIndexLayer-BIpvPnBj.js";import"./index-BeswcyzT.js";import"./index-Ds1Dnrj7.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DZeHLFMu.js";import"./redux-toolkit.esm-CacGhokq.js";import"./axisSelectors-BlwzMN7F.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DeejLAoV.js";import"./tags-1ets24TJ.js";import"./Layer-C6C8hmBo.js";import"./types-Tc-MF5n4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CrZcw6wH.js";import"./index-CdQuslZb.js";import"./index-iN5nJ9rG.js";import"./RechartsWrapper-C_f3Af8f.js";import"./index-rQt431HZ.js";import"./fillDefinitions-CvjMGEQC.js";import"./CartesianChart-DbeFDeVg.js";import"./chartDataContext-B-_r-Vbc.js";import"./CategoricalChart-DbLeSSUK.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CqNdPkrd.js";import"./Rectangle-tg0fhyje.js";import"./useAnimationId-pU69YRhs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DYUQDpCg.js";import"./tooltipContext-CvOdq71f.js";import"./ErrorBarContext-DjGroCCy.js";import"./activeStyles-CImhq_E_.js";import"./SetGraphicalItem-DJLPo_qJ.js";import"./getZIndexFromUnknown-Cyh0Q_EW.js";import"./useEffectiveDataKey-CArB_Ujp.js";import"./getRadiusAndStrokeWidthFromDot-vcX5aPQu.js";import"./Curve-DEilwZCE.js";import"./step-DM5cAVeL.js";import"./path-BBMZd4YL.js";import"./ActivePoints-W8wkme-8.js";import"./Dot-Bj3iD8-d.js";import"./Symbols-BSfMVZMt.js";import"./symbol-tmM5dlMv.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Y-R5y4ty.js";import"./Sector-DZP1acpV.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
