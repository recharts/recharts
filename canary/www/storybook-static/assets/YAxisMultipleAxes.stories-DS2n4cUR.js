import{R as t}from"./iframe-BV3uPq3Z.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-4L4OejKu.js";import{R as l}from"./zIndexSlice-DOGfxn9T.js";import{C as x}from"./ComposedChart-D6pAJoYh.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BZ1xTBn2.js";import{L as a}from"./Line-D8HCoTzk.js";import{X as c}from"./XAxis-LupphGzb.js";import{T as g}from"./Tooltip-DE_3idNy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-1RM_cW0V.js";import"./get-cmkoey9f.js";import"./Label-Bcq65vzu.js";import"./Text-CYeMfyDS.js";import"./ZIndexLayer-D6SPdl2O.js";import"./index-Ch6ycLiO.js";import"./index-fewoIw0k.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DCU15e9B.js";import"./redux-toolkit.esm-NLEvpZ5x.js";import"./axisSelectors-BlaCygCG.js";import"./diverging-BrHYtsGv.js";import"./CartesianAxis-BfZbT-m9.js";import"./Layer-v8FGsGER.js";import"./types-NsiM-6Or.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DPJscTdZ.js";import"./index-D6OiTUF4.js";import"./index-BR_xgLs4.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-DdufEpzM.js";import"./index-q-WPP4U6.js";import"./fillDefinitions-DM11dGE_.js";import"./CartesianChart-DvW27bXR.js";import"./chartDataContext-DwguIrad.js";import"./CategoricalChart-BF4nUuRe.js";import"./dataEntryStyles-BqnDYU2f.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BWr6kj36.js";import"./useAnimationId-fyBAxvoZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-rQVSMS5d.js";import"./tooltipContext-Dpl6JNLn.js";import"./ErrorBarContext-CooD7JqB.js";import"./activeStyles-BvqS5Nop.js";import"./SetGraphicalItem-brin6YPv.js";import"./getZIndexFromUnknown-xIsmJGX8.js";import"./useEffectiveDataKey-CL8f3Iug.js";import"./useZoomAwareAnimation-BWn6OreW.js";import"./omit-DVpXBQVg.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CavP3Uii.js";import"./Curve-BU66ntO1.js";import"./step-DE_Gk9il.js";import"./path-BBMZd4YL.js";import"./ActivePoints-QL5PLtHp.js";import"./Dot-CvBtiTF2.js";import"./Symbols-3xEX52FK.js";import"./symbol-DDfQQwEI.js";import"./getUniqPayload-BsJggR4O.js";import"./uniqBy-scdDexh5.js";import"./iteratee-DVFN373N.js";import"./Cross-DRAzooDd.js";import"./Sector-C6KDl97W.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
