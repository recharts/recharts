import{R as t}from"./iframe-ClcNgFTC.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Cb9SiR9o.js";import{R as l}from"./zIndexSlice-D233-VNj.js";import{C as x}from"./ComposedChart-DjPDYPxP.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CeO0OUlv.js";import{L as a}from"./Line-Cvg84uc4.js";import{X as c}from"./XAxis-BdgpSgOJ.js";import{T as g}from"./Tooltip-Ch7xnAJt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CKCRfi8N.js";import"./get-DkFe6FfX.js";import"./Label-CXVJS4Fl.js";import"./Text-CDlRKyU_.js";import"./ZIndexLayer-BlhjkUD_.js";import"./index-DvFSo5ex.js";import"./index-BzE-vFwU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BZaznLRW.js";import"./redux-toolkit.esm-qbKRCG9A.js";import"./axisSelectors-zxMaK5W6.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-COF5z_t7.js";import"./tags-1ets24TJ.js";import"./Layer-CatI_X8K.js";import"./types-BVUn1IMf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CXmbDB1A.js";import"./index-CBHX-s7o.js";import"./index-CdbA7dA8.js";import"./RechartsWrapper-Bl6Lkyte.js";import"./index-Dg-K2FGP.js";import"./fillDefinitions-BEWpEGBq.js";import"./CartesianChart-N_KtqU3o.js";import"./chartDataContext-B2QIWOHQ.js";import"./CategoricalChart-C2Cb2kLj.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BVXJ88qW.js";import"./Rectangle-C8R1K0Aw.js";import"./useAnimationId-CFCIrllZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-JkULlDZa.js";import"./tooltipContext-BfnF-n-N.js";import"./ErrorBarContext-DcAeh2Hu.js";import"./activeStyles-BxjK7hs-.js";import"./SetGraphicalItem-ClT7COTO.js";import"./getZIndexFromUnknown-CMXUEYKc.js";import"./useEffectiveDataKey-BnQ73eu9.js";import"./getRadiusAndStrokeWidthFromDot-DNsLqDTA.js";import"./Curve-D_ZZSaf4.js";import"./step-BuDUCLZt.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DG4mzg1J.js";import"./Dot-DfgM3xKP.js";import"./Symbols-CACwGWvj.js";import"./symbol-CpI2OFMx.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-aIF26d2n.js";import"./Sector-CQMtd5X8.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
