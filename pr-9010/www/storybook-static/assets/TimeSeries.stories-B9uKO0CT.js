import{R as e}from"./iframe-DOFXBUHC.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-CMHs6tXJ.js";import{R as h}from"./zIndexSlice-CRbPziY0.js";import{C as g}from"./ComposedChart-FRJKyxz0.js";import{L as x}from"./Line-BMAQhuLJ.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-CTI0zdvS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C6UvMeQz.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-Bd6ttHxq.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-C7KX7jYx.js";import"./index-BW89aQyO.js";import"./index-D5_-e1Oz.js";import"./Layer-CWz3nSCI.js";import"./Text-BwBxeqXo.js";import"./ZIndexLayer-DHoUqX5-.js";import"./Label-Baf5i-rt.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DXhPeylc.js";import"./types-ByodU_vx.js";import"./getTicks-BC1GB_En.js";import"./zoomAnimationRegistry-C6rfwx3T.js";import"./renderedTicksSlice-0rA5DK-n.js";import"./index-Bj70pP2N.js";import"./index-BSg0n_5S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-Qg4Mp-0P.js";import"./RechartsWrapper-C3hf4TPu.js";import"./index-BNjXr2vn.js";import"./fillDefinitions-DtBPar-K.js";import"./CartesianChart-C5_HzZiC.js";import"./chartDataContext-xqTdmFEK.js";import"./CategoricalChart-CTgFpcTU.js";import"./once-Cymp7K-m.js";import"./Curve-DrtDPutl.js";import"./step-CmhrrOkn.js";import"./path-BBMZd4YL.js";import"./useAnimationId-bDF2df1P.js";import"./dataEntryStyles-B2aTvo1A.js";import"./ActivePoints-CyFDICuS.js";import"./Dot-Bw0j5Usk.js";import"./Symbols-C8KMTkE2.js";import"./symbol-RmSAtndt.js";import"./activeStyles-DpOhk2Cj.js";import"./ErrorBarContext-bU43SUoB.js";import"./SetGraphicalItem-DC1lCmSE.js";import"./useIsDotOffScreen-C8ratADd.js";import"./ActiveShapeUtils-aK8Q3Fth.js";import"./useEffectiveDataKey-pxhFCUx2.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-AYb4Heth.js";import"./Rectangle-DiIIumQ8.js";import"./util-Dxo8gN5i.js";import"./Sector-C1cOcRIy.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
