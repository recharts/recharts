import{R as t}from"./iframe-WYSJ9bia.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-B1jKAbFD.js";import{R as h}from"./zIndexSlice-CnN3D3GI.js";import{L as A}from"./LineChart-Ddzkj0-y.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-Cg75wFW_.js";import{X as f}from"./XAxis-BlNIYg6R.js";import{L as E}from"./Legend-B-m1ov-b.js";import{L as i}from"./Line-B2BLJowg.js";import{T as v}from"./Tooltip-DUjIeq1C.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CU6OFE-Z.js";import"./get-cmkoey9f.js";import"./Label-DU5UJjdw.js";import"./Text-CmGpxMHa.js";import"./ZIndexLayer-BbC25w-J.js";import"./index-C2C4RDID.js";import"./index-CTl9NIhQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DMN-Cedq.js";import"./redux-toolkit.esm-C4d_7vbZ.js";import"./axisSelectors-B_IGqS8z.js";import"./diverging-Dk8hrBJD.js";import"./CartesianAxis-BQUCrPX6.js";import"./Layer-Dw9sFHlh.js";import"./types-DYNtjAcZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CCZ4FoNc.js";import"./index-CG7lzNeI.js";import"./index-DshqwfsU.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-4zbmDVBs.js";import"./index-D5wupcAF.js";import"./fillDefinitions-C7s3Z_Pd.js";import"./CartesianChart-CJJdIfCy.js";import"./chartDataContext-D5Xc0yc5.js";import"./CategoricalChart-BL3JjEPx.js";import"./Symbols-ClgbMv_Y.js";import"./symbol-DURdSrP0.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C36Z_uEg.js";import"./uniqBy-D7MBAUvX.js";import"./iteratee-DjBW6WZz.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dodw4mbr.js";import"./Curve-DCrk_djg.js";import"./step-Byy2YlEp.js";import"./useZoomAwareAnimation-CaWKNtBg.js";import"./dataEntryStyles-DTAxQ-ET.js";import"./ActivePoints-DFd-_MFq.js";import"./Dot-Be5GixPc.js";import"./activeStyles-KAUMzBHJ.js";import"./useAnimationId-C12Jz33I.js";import"./ErrorBarContext-C7Ph0WCl.js";import"./SetGraphicalItem-CIk1VDpr.js";import"./ActiveShapeUtils-A8PuUCYz.js";import"./useEffectiveDataKey-1Ifbffdh.js";import"./Cross-Cqr00QIH.js";import"./Rectangle-CiEd9LKY.js";import"./util-Dxo8gN5i.js";import"./Sector-CjrKi_cI.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Mt as __namedExportsOrder,jt as default};
