import{R as t}from"./iframe-WYSJ9bia.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-B1jKAbFD.js";import{R as l}from"./zIndexSlice-CnN3D3GI.js";import{C as x}from"./ComposedChart-D45IJhkj.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DCnvsEVb.js";import{L as a}from"./Line-B2BLJowg.js";import{X as c}from"./XAxis-BlNIYg6R.js";import{T as g}from"./Tooltip-DUjIeq1C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CU6OFE-Z.js";import"./get-cmkoey9f.js";import"./Label-DU5UJjdw.js";import"./Text-CmGpxMHa.js";import"./ZIndexLayer-BbC25w-J.js";import"./index-C2C4RDID.js";import"./index-CTl9NIhQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DMN-Cedq.js";import"./redux-toolkit.esm-C4d_7vbZ.js";import"./axisSelectors-B_IGqS8z.js";import"./diverging-Dk8hrBJD.js";import"./CartesianAxis-BQUCrPX6.js";import"./Layer-Dw9sFHlh.js";import"./types-DYNtjAcZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CCZ4FoNc.js";import"./index-CG7lzNeI.js";import"./index-DshqwfsU.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-4zbmDVBs.js";import"./index-D5wupcAF.js";import"./fillDefinitions-C7s3Z_Pd.js";import"./CartesianChart-CJJdIfCy.js";import"./chartDataContext-D5Xc0yc5.js";import"./CategoricalChart-BL3JjEPx.js";import"./dataEntryStyles-DTAxQ-ET.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CiEd9LKY.js";import"./useAnimationId-C12Jz33I.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-A8PuUCYz.js";import"./tooltipContext-BUSgHYUh.js";import"./ErrorBarContext-C7Ph0WCl.js";import"./activeStyles-KAUMzBHJ.js";import"./SetGraphicalItem-CIk1VDpr.js";import"./getZIndexFromUnknown-CfzOaU87.js";import"./useEffectiveDataKey-1Ifbffdh.js";import"./useZoomAwareAnimation-CaWKNtBg.js";import"./omit-SRSJiiQK.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dodw4mbr.js";import"./Curve-DCrk_djg.js";import"./step-Byy2YlEp.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DFd-_MFq.js";import"./Dot-Be5GixPc.js";import"./Symbols-ClgbMv_Y.js";import"./symbol-DURdSrP0.js";import"./getUniqPayload-C36Z_uEg.js";import"./uniqBy-D7MBAUvX.js";import"./iteratee-DjBW6WZz.js";import"./Cross-Cqr00QIH.js";import"./Sector-CjrKi_cI.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
