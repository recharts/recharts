import{R as t}from"./iframe-BZvJ1PM7.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BZqH_ii5.js";import{R as l}from"./zIndexSlice-C-GiFEVG.js";import{C as x}from"./ComposedChart-DJ6gHs6P.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-xehN5cLV.js";import{L as a}from"./Line-Cwx5u5_x.js";import{X as c}from"./XAxis-TRIdngzh.js";import{T as g}from"./Tooltip-CNHcAUhF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGmd7J6b.js";import"./get-cmkoey9f.js";import"./Label-BoVTj495.js";import"./Text-FmpLt8Cr.js";import"./ZIndexLayer-hL0SmK00.js";import"./index-BtXYmnGB.js";import"./index-BUuvhhVH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B7OhplEi.js";import"./redux-toolkit.esm-BDtH1X8R.js";import"./axisSelectors-DSTvNXje.js";import"./diverging-DH-Qleto.js";import"./CartesianAxis-DPvYgiCW.js";import"./Layer-Dnf8nPwn.js";import"./types-WVK27M0H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-qxrocVJv.js";import"./index-DlsOTnqa.js";import"./index-Dn9O9r4e.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Dk-HdjXm.js";import"./index-Bax8DsWb.js";import"./fillDefinitions-B2BAUBhN.js";import"./CartesianChart-Dvkb8LSg.js";import"./chartDataContext-DO502E5z.js";import"./CategoricalChart-BKvy85zs.js";import"./dataEntryStyles-oXX26DHp.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CD-fMCpS.js";import"./useAnimationId-Dbyj16JX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJGYi4fc.js";import"./tooltipContext-BrWYFTMP.js";import"./ErrorBarContext-CzHdDCLf.js";import"./activeStyles-DsjY3PjB.js";import"./SetGraphicalItem-BnmO-A6A.js";import"./getZIndexFromUnknown-UIBq-1QN.js";import"./useEffectiveDataKey-C1IiMlcY.js";import"./useZoomAwareAnimation-BF8isBFK.js";import"./omit-BoaxdmiF.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BoIK2xZ1.js";import"./Curve-CrIk8KNx.js";import"./step-DMsw7KKb.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Buy9VTzA.js";import"./Dot-Df-7l-O2.js";import"./Symbols-C1xQBc83.js";import"./symbol-D_Ma09Cd.js";import"./getUniqPayload-Bh8OwQM6.js";import"./uniqBy-CbH-PTF7.js";import"./iteratee-CI_qFSmI.js";import"./Cross-D3fKzxWB.js";import"./Sector-CopAoZG1.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
